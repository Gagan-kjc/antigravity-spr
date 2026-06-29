const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const path = require('path');
const dotenv = require('dotenv');
const { initializeDatabase, getPool } = require('./db');
const { spawn } = require('child_process');
const crypto = require('crypto');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Configure session
app.use(session({
  secret: process.env.SESSION_SECRET || 'fallback_secret_key_antigravity',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24, // 24 hours
    secure: false // Use true in production with HTTPS
  }
}));

// Route for homepage
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Authentication middleware
function checkAuth(req, res, next) {
  if (req.session.userId) {
    next();
  } else {
    res.status(401).json({ success: false, message: 'Unauthorized. Please login.' });
  }
}

// User Registration endpoint
app.post('/api/register', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Username and password are required.' });
  }

  const pool = getPool();
  if (!pool) {
    return res.status(500).json({ 
      success: false, 
      message: 'Database connection is not initialized. Please verify database settings in .env file.' 
    });
  }

  try {
    // Check if user already exists
    const [existingUsers] = await pool.query('SELECT id FROM users WHERE username = ?', [username]);
    if (existingUsers.length > 0) {
      return res.status(409).json({ success: false, message: 'Username already exists.' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Save user to database
    await pool.query('INSERT INTO users (username, password) VALUES (?, ?)', [username, hashedPassword]);
    return res.json({ success: true, message: 'Registration successful! You can now log in.' });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({ success: false, message: 'Database error occurred during registration.' });
  }
});

// User Login endpoint
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Username and password are required.' });
  }

  const pool = getPool();
  if (!pool) {
    return res.status(500).json({ 
      success: false, 
      message: 'Database connection is not initialized. Please verify database settings in .env file.' 
    });
  }

  try {
    // Find user
    const [rows] = await pool.query('SELECT * FROM users WHERE username = ?', [username]);
    if (rows.length === 0) {
      return res.status(401).json({ success: false, message: 'Invalid username or password.' });
    }

    const user = rows[0];

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid username or password.' });
    }

    // Save session
    req.session.userId = user.id;
    req.session.username = user.username;

    return res.json({ 
      success: true, 
      user: { id: user.id, username: user.username },
      message: 'Login successful!' 
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ success: false, message: 'Database error occurred during login.' });
  }
});

// Logout endpoint
app.post('/api/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ success: false, message: 'Could not log out.' });
    }
    res.clearCookie('connect.sid');
    return res.json({ success: true, message: 'Logged out successfully.' });
  });
});

// Get Current User session endpoint
app.get('/api/user', (req, res) => {
  if (req.session.userId) {
    res.json({ success: true, username: req.session.username });
  } else {
    res.json({ success: false });
  }
});

// ==========================================
// Web Terminal Process Emulator Routes
// ==========================================
const activeProcesses = new Map();

// Start a terminal process
app.post('/api/terminal/start', checkAuth, (req, res) => {
  const { version } = req.body;
  if (!version) {
    return res.status(400).json({ success: false, message: 'Version is required.' });
  }

  const nameMap = {
    'v1.0.0': 'calculator',
    'v1.1.0': 'file_reader',
    'v2.0.0': 'logger',
    'v3.0.0': 'cleaner'
  };

  const exeName = nameMap[version.toLowerCase()];
  if (!exeName) {
    return res.status(400).json({ success: false, message: 'Invalid software version.' });
  }

  const downloadsDir = path.join(__dirname, 'public', 'downloads');
  const exePath = path.join(downloadsDir, `${exeName}.exe`);

  if (!require('fs').existsSync(exePath)) {
    return res.status(404).json({ success: false, message: `Patched binary for ${version} not found on server.` });
  }

  try {
    const proc = spawn(exePath, [], {
      cwd: downloadsDir,
      env: { ...process.env, DOTNET_CLI_UI_LANGUAGE: 'en' }
    });

    const pid = crypto.randomUUID();
    const processInfo = {
      proc,
      outputBuffer: '',
      exited: false,
      exitCode: null,
      lastActive: Date.now()
    };

    proc.stdout.on('data', (data) => {
      processInfo.outputBuffer += data.toString();
      processInfo.lastActive = Date.now();
    });

    proc.stderr.on('data', (data) => {
      processInfo.outputBuffer += data.toString();
      processInfo.lastActive = Date.now();
    });

    proc.on('close', (code) => {
      processInfo.exited = true;
      processInfo.exitCode = code;
      processInfo.lastActive = Date.now();
      console.log(`Executable process ${pid} exited with code ${code}`);
    });

    proc.on('error', (err) => {
      processInfo.outputBuffer += `\r\n[Runtime Error]: ${err.message}\r\n`;
      processInfo.exited = true;
      processInfo.lastActive = Date.now();
    });

    activeProcesses.set(pid, processInfo);
    return res.json({ success: true, pid });
  } catch (error) {
    console.error('Failed to spawn executable:', error);
    return res.status(500).json({ success: false, message: `Could not launch binary: ${error.message}` });
  }
});

// Poll terminal output
app.get('/api/terminal/poll/:pid', checkAuth, (req, res) => {
  const { pid } = req.params;
  const processInfo = activeProcesses.get(pid);

  if (!processInfo) {
    return res.status(404).json({ success: false, message: 'Process not found or expired.' });
  }

  processInfo.lastActive = Date.now();
  const output = processInfo.outputBuffer;
  processInfo.outputBuffer = ''; // Clear buffer after read

  return res.json({
    success: true,
    output,
    exited: processInfo.exited,
    exitCode: processInfo.exitCode
  });
});

// Send input to terminal
app.post('/api/terminal/input/:pid', checkAuth, (req, res) => {
  const { pid } = req.params;
  const { input } = req.body;
  const processInfo = activeProcesses.get(pid);

  if (!processInfo) {
    return res.status(404).json({ success: false, message: 'Process not found or expired.' });
  }

  if (processInfo.exited) {
    return res.status(400).json({ success: false, message: 'Process has already exited.' });
  }

  processInfo.lastActive = Date.now();
  try {
    processInfo.proc.stdin.write(input + '\r\n');
    return res.json({ success: true });
  } catch (error) {
    return res.status(500).json({ success: false, message: `Failed to write input: ${error.message}` });
  }
});

// Terminate terminal process
app.post('/api/terminal/kill/:pid', checkAuth, (req, res) => {
  const { pid } = req.params;
  const processInfo = activeProcesses.get(pid);

  if (!processInfo) {
    return res.status(404).json({ success: false, message: 'Process not found or expired.' });
  }

  try {
    if (!processInfo.exited) {
      processInfo.proc.kill();
    }
    activeProcesses.delete(pid);
    return res.json({ success: true, message: 'Process terminated.' });
  } catch (error) {
    return res.status(500).json({ success: false, message: `Failed to kill process: ${error.message}` });
  }
});

// Cleanup stale processes (inactive for > 5 minutes)
setInterval(() => {
  const now = Date.now();
  for (const [pid, processInfo] of activeProcesses.entries()) {
    if (now - processInfo.lastActive > 5 * 60 * 1000) {
      console.log(`Cleaning up stale terminal process ${pid}`);
      try {
        if (!processInfo.exited) {
          processInfo.proc.kill();
        }
      } catch (err) {
        // Ignore
      }
      activeProcesses.delete(pid);
    }
  }
}, 60 * 1000);

// Start database and server
async function startServer() {
  console.log('Initializing database connection...');
  const initialized = await initializeDatabase();
  if (!initialized) {
    console.warn('WARNING: Database failed to initialize. Auth APIs will be unavailable until MySQL configuration is set.');
  }
  
  app.listen(PORT, () => {
    console.log(`===================================================`);
    console.log(`Server is running at: http://localhost:${PORT}`);
    console.log(`===================================================`);
  });
}

startServer();
