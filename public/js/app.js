// Frontend Controller Logic
document.addEventListener('DOMContentLoaded', () => {
  // Elements - View Toggle
  const authSection = document.getElementById('auth-section');
  const dashboardSection = document.getElementById('dashboard-section');
  const loginView = document.getElementById('login-view');
  const registerView = document.getElementById('register-view');

  // Buttons for screen switching
  const goToRegisterBtn = document.getElementById('go-to-register');
  const goToLoginBtn = document.getElementById('go-to-login');

  // Auth Forms
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');

  // Error/Success Displays
  const loginError = document.getElementById('login-error');
  const registerError = document.getElementById('register-error');
  const registerSuccess = document.getElementById('register-success');

  // Dashboard Info Elements
  const userDisplayName = document.getElementById('user-display-name');
  const logoutBtn = document.getElementById('btn-logout');

  // Version Selection elements
  const versionInput = document.getElementById('version-input');
  const btnLoadVersion = document.getElementById('btn-load-version');
  const versionInputError = document.getElementById('version-input-error');
  const workspaceEmptyState = document.getElementById('workspace-empty-state');
  const workspaceActiveState = document.getElementById('workspace-active-state');
  
  const activeVersionTitle = document.getElementById('active-version-title');
  const errorCode = document.getElementById('error-code');
  const errorStackTrace = document.getElementById('error-stack-trace');
  const errorExplanationText = document.getElementById('error-explanation-text');
  
  const btnFindSolution = document.getElementById('btn-find-solution');
  const solutionPanel = document.getElementById('solution-panel');
  const solutionExplanationText = document.getElementById('solution-explanation-text');
  const diffCodeBlock = document.getElementById('diff-code-block');
  const btnDownloadExe = document.getElementById('btn-download-exe');

  // Full Code accordion elements
  const btnToggleFullCode = document.getElementById('btn-toggle-full-code');
  const fullCodeBody = document.getElementById('full-code-body');
  const fullCodeBlock = document.getElementById('full-code-block');
  const btnCopyFullCode = document.getElementById('btn-copy-full-code');
  const accordionArrow = document.getElementById('accordion-arrow');

  // Terminal Emulator elements
  const btnStartTerminal = document.getElementById('btn-start-terminal');
  const btnKillTerminal = document.getElementById('btn-kill-terminal');
  const terminalEmptyState = document.getElementById('terminal-empty-state');
  const terminalActiveState = document.getElementById('terminal-active-state');
  const terminalScreen = document.getElementById('terminal-screen');
  const terminalInputForm = document.getElementById('terminal-input-form');
  const terminalInput = document.getElementById('terminal-input');

  let activeTerminalPid = null;
  let terminalPollInterval = null;

  const calculatorFullCode = `using System;

namespace CalculatorApp
{
    class Program
    {
        static void Main(string[] args)
        {
            Console.Clear();
            Console.ForegroundColor = ConsoleColor.Cyan;
            Console.WriteLine("=================================================");
            Console.WriteLine("        FIXED CALCULATOR UTILITY (v1.0.0)        ");
            Console.WriteLine("=================================================");
            Console.ResetColor();
            Console.WriteLine("Info: Divisor checking has been successfully implemented.");
            Console.WriteLine();

            while (true)
            {
                Console.Write("Enter first integer (or type 'exit' to quit): ");
                string? inputA = Console.ReadLine();
                if (inputA?.ToLower() == "exit") break;

                if (!int.TryParse(inputA, out int a))
                {
                    Console.ForegroundColor = ConsoleColor.Red;
                    Console.WriteLine("Error: Invalid integer input.");
                    Console.ResetColor();
                    continue;
                }

                Console.Write("Enter second integer: ");
                string? inputB = Console.ReadLine();
                if (!int.TryParse(inputB, out int b))
                {
                    Console.ForegroundColor = ConsoleColor.Red;
                    Console.WriteLine("Error: Invalid integer input.");
                    Console.ResetColor();
                    continue;
                }

                // Fixed: Check for division by zero before performing division
                if (b == 0)
                {
                    Console.ForegroundColor = ConsoleColor.Yellow;
                    Console.WriteLine("Warning: Division by zero caught and handled safely. Division by zero is not allowed.");
                    Console.ResetColor();
                }
                else
                {
                    Console.ForegroundColor = ConsoleColor.Green;
                    Console.WriteLine($"Result: {a} / {b} = {a / b}");
                    Console.ResetColor();
                }
                Console.WriteLine();
            }

            Console.WriteLine("Exiting Calculator. Goodbye!");
        }
    }
}`;

  const fileReaderFullCode = `using System;
using System.IO;

namespace FileReaderApp
{
    class Program
    {
        static void Main(string[] args)
        {
            Console.Clear();
            Console.ForegroundColor = ConsoleColor.Cyan;
            Console.WriteLine("=================================================");
            Console.WriteLine("        FIXED FILE READER UTILITY (v1.1.0)       ");
            Console.WriteLine("=================================================");
            Console.ResetColor();
            Console.WriteLine("Info: File-exists checking and Try-Catch are active.");
            Console.WriteLine();

            string fileName = "config.txt";

            // Fixed: Check if file exists, and if not, create a default file instead of crashing
            if (!File.Exists(fileName))
            {
                Console.ForegroundColor = ConsoleColor.Yellow;
                Console.WriteLine($"\nWarning: '{fileName}' not found. Initializing a new default configuration file...");
                Console.ResetColor();

                try
                {
                    File.WriteAllText(fileName, "## App Configuration Settings\\nTheme=Dark\\nLogLevel=Debug\\nVersion=1.1.0\\nStatus=Active");
                    Console.ForegroundColor = ConsoleColor.Green;
                    Console.WriteLine($"Success: Created default '{fileName}' file.");
                    Console.ResetColor();
                }
                catch (Exception ex)
                {
                    Console.ForegroundColor = ConsoleColor.Red;
                    Console.WriteLine($"Error creating '{fileName}': {ex.Message}");
                    Console.ResetColor();
                    return;
                }
            }

            // Fixed: Try-Catch block to handle reads gracefully
            try
            {
                string content = File.ReadAllText(fileName);
                Console.WriteLine();
                Console.ForegroundColor = ConsoleColor.Green;
                Console.WriteLine($"--- Reading Content from '{fileName}' ---");
                Console.ResetColor();
                Console.WriteLine(content);
                Console.ForegroundColor = ConsoleColor.Green;
                Console.WriteLine("-----------------------------------------");
                Console.ResetColor();
            }
            catch (Exception ex)
            {
                Console.ForegroundColor = ConsoleColor.Red;
                Console.WriteLine($"Error reading '{fileName}': {ex.Message}");
                Console.ResetColor();
            }

            Console.WriteLine();
            Console.WriteLine("Press any key to exit.");
            Console.ReadKey();
        }
    }
}`;

  const loggerFullCode = `using System;
using System.Collections.Generic;
using System.Threading;

namespace LoggerApp
{
    class Program
    {
        static void Main(string[] args)
        {
            Console.Clear();
            Console.ForegroundColor = ConsoleColor.Cyan;
            Console.WriteLine("=================================================");
            Console.WriteLine("         FIXED MEMORY LOGGER APP (v2.0.0)        ");
            Console.WriteLine("=================================================");
            Console.ResetColor();
            Console.WriteLine("Info: Loop iteration boundaries and sleep delays are implemented.");
            Console.WriteLine();

            Console.WriteLine("Press enter to start safe memory logging (10 iterations max)...");
            Console.ReadLine();

            List<string> logStore = new List<string>();
            int maxIterations = 10;

            // Fixed: Limited loop size and added delay to manage memory allocation
            for (int i = 1; i <= maxIterations; i++)
            {
                string logMessage = $"[{DateTime.Now:yyyy-MM-dd HH:mm:ss.fff}] SUCCESS - Transaction {i * 1489} committed to database store.";
                logStore.Add(logMessage);

                Console.ForegroundColor = ConsoleColor.Green;
                Console.WriteLine(logMessage);
                Console.ResetColor();

                Thread.Sleep(300); // 0.3s sleep delay
            }

            Console.WriteLine();
            Console.ForegroundColor = ConsoleColor.Cyan;
            Console.WriteLine($"Process ended safely. Logged {logStore.Count} entries.");
            Console.ResetColor();
            Console.WriteLine("Press any key to exit.");
            Console.ReadKey();
        }
    }
}`;

  const cleanerFullCode = `using System;
using System.IO;

namespace CleanerApp
{
    class Program
    {
        static void Main(string[] args)
        {
            Console.Clear();
            Console.ForegroundColor = ConsoleColor.Cyan;
            Console.WriteLine("=================================================");
            Console.WriteLine("        FIXED TEMP DIR CLEANER TOOL (v3.0.0)     ");
            Console.WriteLine("=================================================");
            Console.ResetColor();
            Console.WriteLine("Info: Deletions are sandboxed to a safe workspace subdirectory.");
            Console.WriteLine();

            // Fixed: Restricted file cleaning to a specific local subfolder
            string targetDirName = "safe_temp_workspace";
            string safeTempDir = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, targetDirName);

            if (!Directory.Exists(safeTempDir))
            {
                Directory.CreateDirectory(safeTempDir);
                // Seed some dummy temporary files to clean
                for (int i = 1; i <= 3; i++)
                {
                    File.WriteAllText(Path.Combine(safeTempDir, "temp_file_" + i + ".tmp"), "Unnecessary system cache log metadata #" + i);
                }
                Console.WriteLine($"Initialized safe directory at: {safeTempDir}");
                Console.WriteLine("Generated 3 test files to clean.");
                Console.WriteLine();
            }

            Console.WriteLine($"Target Folder to Clean: {safeTempDir}");
            Console.Write("Are you sure you want to clean this safe temporary directory? (y/n): ");
            string? answer = Console.ReadLine();

            if (answer?.ToLower() == "y" || answer?.ToLower() == "yes")
            {
                try
                {
                    string[] files = Directory.GetFiles(safeTempDir);
                    if (files.Length == 0)
                    {
                        Console.ForegroundColor = ConsoleColor.Yellow;
                        Console.WriteLine("No temporary files found in workspace.");
                        Console.ResetColor();
                    }
                    else
                    {
                        int count = 0;
                        foreach (string file in files)
                        {
                            File.Delete(file);
                            Console.WriteLine($"Successfully Deleted: {Path.GetFileName(file)}");
                            count++;
                        }
                        Console.ForegroundColor = ConsoleColor.Green;
                        Console.WriteLine($"Clean completed! Deleted {count} temporary items.");
                        Console.ResetColor();
                    }
                }
                catch (UnauthorizedAccessException)
                {
                    Console.ForegroundColor = ConsoleColor.Red;
                    Console.WriteLine("Error: Access denied to one or more files in target directory.");
                    Console.ResetColor();
                }
                catch (Exception ex)
                {
                    Console.ForegroundColor = ConsoleColor.Red;
                    Console.WriteLine($"Error cleaning workspace: {ex.Message}");
                    Console.ResetColor();
                }
            }
            else
            {
                Console.WriteLine("Clean operation cancelled by user.");
            }

            Console.WriteLine();
            Console.WriteLine("Press any key to exit.");
            Console.ReadKey();
        }
    }
}`;

  // Error database
  const errorsData = {
    'v1.0.0': {
      title: 'v1.0.0 (Calculator Utility)',
      code: 'INTEGER_DIVIDE_BY_ZERO',
      stackTrace: `Unhandled exception. System.DivideByZeroException: Attempted to divide by zero.
   at CalculatorApp.Program.Main(String[] args) in C:\\workspace\\src\\calculator\\Program.cs:line 45
   at CalculatorApp.Program.<Main>(String[] args)`,
      explanation: 'The program directly divides two integers parsed from user input (a / b) without checking if the divisor (b) is zero. In C#, integer division by zero throws an unhandled DivideByZeroException, causing the console to crash instantly.',
      solution: 'Verify the denominator before dividing. If it is 0, display a warning message, skip division, and gracefully request a new input, eliminating the crash hazard completely.',
      exePath: 'downloads/calculator.exe',
      fullCode: calculatorFullCode,
      diff: `  Console.Write("Enter second integer: ");
  string? inputB = Console.ReadLine();
  int.TryParse(inputB, out int b);

<span class="d-rem">- // Directly divide and output
- Console.WriteLine($"Result: {a} / {b} = {a / b}");</span>
<span class="d-add">+ // Fixed: Check for division by zero before performing division
+ if (b == 0)
+ {
+     Console.ForegroundColor = ConsoleColor.Yellow;
+     Console.WriteLine("Warning: Division by zero caught and handled safely. Division by zero is not allowed.");
+     Console.ResetColor();
+ }
+ else
+ {
+     Console.ForegroundColor = ConsoleColor.Green;
+     Console.WriteLine($"Result: {a} / {b} = {a / b}");
+     Console.ResetColor();
+ }</span>`
    },
    'v1.1.0': {
      title: 'v1.1.0 (File Reader Tool)',
      code: 'FILE_NOT_FOUND',
      stackTrace: `Unhandled exception. System.IO.FileNotFoundException: Could not find file 'C:\\workspace\\config.txt'.
File name: 'C:\\workspace\\config.txt'
   at System.IO.FileStream.ValidateFileHandle(SafeFileHandle fileHandle)
   at System.IO.FileStream..ctor(String path, FileMode mode, FileAccess access)
   at System.IO.File.InternalReadAllText(String path, Encoding encoding)
   at FileReaderApp.Program.Main(String[] args) in C:\\workspace\\src\\file_reader\\Program.cs:line 19`,
      explanation: 'The file reader tool attempts to read the content of "config.txt" using File.ReadAllText. If the configuration file is missing, .NET throws an unhandled FileNotFoundException, crashing the runner instead of operating with defaults.',
      solution: 'Check file presence using File.Exists(). If absent, create a default file containing starter key-value settings. Then, wrap reading operations in a try-catch block for complete file system resilience.',
      exePath: 'downloads/file_reader.exe',
      fullCode: fileReaderFullCode,
      diff: `  string fileName = "config.txt";

<span class="d-rem">- // Directly reads text, crashing if absent
- string content = File.ReadAllText(fileName);
- Console.WriteLine(content);</span>
<span class="d-add">+ // Fixed: Check if file exists, and if not, create a default file instead of crashing
+ if (!File.Exists(fileName))
+ {
+     Console.WriteLine($"Warning: '{fileName}' not found. Initializing a new default configuration file...");
+     File.WriteAllText(fileName, "## App Configuration Settings\\nTheme=Dark\\nLogLevel=Debug\\nVersion=1.1.0\\nStatus=Active");
+ }
+ 
+ // Fixed: Try-Catch block to handle reads gracefully
+ try
+ {
+     string content = File.ReadAllText(fileName);
+     Console.WriteLine(content);
+ }
+ catch (Exception ex)
+ {
+     Console.WriteLine($"Error reading file: {ex.Message}");
+ }</span>`
    },
    'v2.0.0': {
      title: 'v2.0.0 (Memory Logger App)',
      code: 'OUT_OF_MEMORY',
      stackTrace: `Fatal error. System.OutOfMemoryException: Exception of type 'System.OutOfMemoryException' was thrown.
   at System.String.CreateString(Int32 length)
   at System.Text.StringBuilder.ToString()
   at LoggerApp.Program.Main(String[] args) in C:\\workspace\\src\\logger\\Program.cs:line 25`,
      explanation: 'The application executes a while(true) loop that creates massive string blocks (1MB each) and appends them to a generic List. Because there are no limits, sleep pauses, or exit criteria, the program consumes all available RAM instantly, triggering a JVM/CLR-level OutOfMemory crash.',
      solution: 'Impose a maximum limit on iterations (e.g. 10 loops) and insert a short delay (e.g., Thread.Sleep(300)) to allow CPU scheduling and prevent uncontrollable heap allocation.',
      exePath: 'downloads/logger.exe',
      fullCode: loggerFullCode,
      diff: `  List<string> logStore = new List<string>();
<span class="d-add">+ int maxIterations = 10;</span>

<span class="d-rem">- while (true)
- {
-     // Infinite growth of huge strings causes rapid memory exhaustion
-     logStore.Add(new string('X', 1000000));
- }</span>
<span class="d-add">+ // Fixed: Limited loop size and added delay to manage memory allocation
+ for (int i = 1; i <= maxIterations; i++)
+ {
+     string logMessage = $"[{DateTime.Now}] SUCCESS - Transaction {i * 1489} committed to database store.";
+     logStore.Add(logMessage);
+     Console.WriteLine(logMessage);
+     Thread.Sleep(300); // 0.3s sleep delay
+ }</span>`
    },
    'v3.0.0': {
      title: 'v3.0.0 (Temp Dir Cleaner)',
      code: 'ACCESS_DENIED_PATH_TRAVERSAL',
      stackTrace: `Unhandled exception. System.UnauthorizedAccessException: Access to the path 'C:\\Windows\\System32' is denied.
   at System.IO.FileSystem.DeleteDirectory(String fullPath, Boolean recursive)
   at CleanerApp.Program.Main(String[] args) in C:\\workspace\\src\\cleaner\\Program.cs:line 27`,
      explanation: 'The cleaner tool deletes user-input folders recursively. If pointed to windows directories, system files, or relative structures, Windows blocks access, causing the application to crash due to an unhandled UnauthorizedAccessException.',
      solution: 'Create a local, sandboxed temp directory (safe_temp_workspace), restrict file deletion strictly to that workspace directory, and capture access errors inside Try-Catch to prevent crashes.',
      exePath: 'downloads/cleaner.exe',
      fullCode: cleanerFullCode,
      diff: `  string targetDirName = "safe_temp_workspace";
<span class="d-add">+ string safeTempDir = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, targetDirName);</span>

<span class="d-rem">- // Dangerous recursive delete on arbitrary user inputs
- Directory.Delete(userPath, true);</span>
<span class="d-add">+ // Fixed: Restricted file cleaning to a specific local subfolder
+ if (!Directory.Exists(safeTempDir))
+ {
+     Directory.CreateDirectory(safeTempDir);
+ }
+ try
+ {
+     string[] files = Directory.GetFiles(safeTempDir);
+     foreach (string file in files)
+     {
+         File.Delete(file);
+         Console.WriteLine($"Successfully Deleted: {Path.GetFileName(file)}");
+     }
+ }
+ catch (UnauthorizedAccessException)
+ {
+     Console.WriteLine("Error: Access denied to files in target directory.");
+ }</span>`
    }
  };

  // Check user session on start
  checkSession();

  // Switch to Register Screen
  goToRegisterBtn.addEventListener('click', () => {
    loginView.classList.remove('active');
    setTimeout(() => {
      registerView.classList.add('active');
      clearAlerts();
    }, 150);
  });

  // Switch to Login Screen
  goToLoginBtn.addEventListener('click', () => {
    registerView.classList.remove('active');
    setTimeout(() => {
      loginView.classList.add('active');
      clearAlerts();
    }, 150);
  });

  // Helper: Clear UI Alerts
  function clearAlerts() {
    loginError.classList.add('hidden');
    registerError.classList.add('hidden');
    registerSuccess.classList.add('hidden');
    loginForm.reset();
    registerForm.reset();
  }

  // Action: Register form submit
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    registerError.classList.add('hidden');
    registerSuccess.classList.add('hidden');

    const username = document.getElementById('register-username').value.trim();
    const password = document.getElementById('register-password').value;

    if (password.length < 6) {
      showError(registerError, 'Password must be at least 6 characters long.');
      return;
    }

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await response.json();

      if (data.success) {
        registerSuccess.textContent = data.message;
        registerSuccess.classList.remove('hidden');
        registerForm.reset();
        setTimeout(() => {
          goToLoginBtn.click();
        }, 1500);
      } else {
        showError(registerError, data.message);
      }
    } catch (err) {
      showError(registerError, 'Server registration error. Check backend connection.');
    }
  });

  // Action: Login form submit
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginError.classList.add('hidden');

    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await response.json();

      if (data.success) {
        enterDashboard(data.user.username);
      } else {
        showError(loginError, data.message);
      }
    } catch (err) {
      showError(loginError, 'Server authentication error. Check connection settings.');
    }
  });

  // Action: Logout
  logoutBtn.addEventListener('click', async () => {
    try {
      const response = await fetch('/api/logout', { method: 'POST' });
      const data = await response.json();
      if (data.success) {
        exitDashboard();
      }
    } catch (err) {
      console.error('Logout error:', err);
    }
  });

  // Action: Load version details
  function loadVersionDetails() {
    versionInputError.classList.add('hidden');
    
    // Normalize user typing: clean, lower case, support formats like "v1.0.0" and "1.0.0"
    let typedVersion = versionInput.value.trim().toLowerCase();
    
    if (!typedVersion) {
      showEmptyState();
      return;
    }

    if (!typedVersion.startsWith('v')) {
      typedVersion = 'v' + typedVersion;
    }

    const versionDetails = errorsData[typedVersion];
    if (versionDetails) {
      // Hide empty state, show active state
      workspaceEmptyState.classList.add('hidden');
      workspaceActiveState.classList.remove('hidden');
      
      // Hide solution until requested
      solutionPanel.classList.add('hidden');

      // Collapse full code accordion initially
      fullCodeBody.classList.add('hidden');
      accordionArrow.classList.remove('rotated');
      
      // Reset terminal sandbox
      resetTerminalUI();

      // Populate details
      activeVersionTitle.textContent = versionDetails.title;
      errorCode.textContent = versionDetails.code;
      errorStackTrace.textContent = versionDetails.stackTrace;
      errorExplanationText.textContent = versionDetails.explanation;
    } else {
      versionInputError.classList.remove('hidden');
      workspaceActiveState.classList.add('hidden');
      workspaceEmptyState.classList.remove('hidden');
    }
  }

  btnLoadVersion.addEventListener('click', loadVersionDetails);
  versionInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      loadVersionDetails();
    }
  });

  // Action: Find Solution Click
  btnFindSolution.addEventListener('click', () => {
    let selectedVersion = versionInput.value.trim().toLowerCase();
    if (!selectedVersion.startsWith('v')) {
      selectedVersion = 'v' + selectedVersion;
    }
    const versionDetails = errorsData[selectedVersion];
    
    if (versionDetails) {
      // Populate and reveal solution panel
      solutionExplanationText.textContent = versionDetails.solution;
      diffCodeBlock.innerHTML = versionDetails.diff;
      fullCodeBlock.textContent = versionDetails.fullCode;
      btnDownloadExe.href = versionDetails.exePath;
      btnDownloadExe.setAttribute('download', `${selectedVersion}_fixed.exe`);
      
      // Collapse full code accordion initially
      fullCodeBody.classList.add('hidden');
      accordionArrow.classList.remove('rotated');
      
      // Reset terminal sandbox initially
      resetTerminalUI();

      solutionPanel.classList.remove('hidden');
      
      // Scroll to solution panel smoothly
      solutionPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  // Action: Full Code Accordion Toggle
  btnToggleFullCode.addEventListener('click', () => {
    const isHidden = fullCodeBody.classList.contains('hidden');
    if (isHidden) {
      fullCodeBody.classList.remove('hidden');
      accordionArrow.classList.add('rotated');
    } else {
      fullCodeBody.classList.add('hidden');
      accordionArrow.classList.remove('rotated');
    }
  });

  // Action: Copy Full Code Button
  btnCopyFullCode.addEventListener('click', () => {
    navigator.clipboard.writeText(fullCodeBlock.textContent).then(() => {
      const btnSpan = btnCopyFullCode.querySelector('span');
      const originalText = btnSpan.textContent;
      btnSpan.textContent = 'Copied!';
      btnCopyFullCode.classList.add('btn-success');
      setTimeout(() => {
        btnSpan.textContent = originalText;
        btnCopyFullCode.classList.remove('btn-success');
      }, 1500);
    });
  });

  // ==========================================
  // Web Terminal Interactive Actions
  // ==========================================
  async function startTerminalProcess() {
    let selectedVersion = versionInput.value.trim().toLowerCase();
    if (!selectedVersion.startsWith('v')) {
      selectedVersion = 'v' + selectedVersion;
    }

    terminalScreen.innerHTML = `<span class="terminal-output-system">[System]: Spawning patched sandbox runner for ${selectedVersion}...</span>\r\n`;
    terminalEmptyState.classList.add('hidden');
    terminalActiveState.classList.remove('hidden');
    btnKillTerminal.classList.remove('hidden');
    terminalInput.value = '';

    try {
      const response = await fetch('/api/terminal/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ version: selectedVersion })
      });
      const data = await response.json();

      if (data.success) {
        activeTerminalPid = data.pid;
        terminalInput.disabled = false;
        terminalInput.focus();
        
        // Start polling terminal stdout/stderr
        terminalPollInterval = setInterval(pollTerminalOutput, 200);
      } else {
        terminalScreen.innerHTML += `<span class="terminal-output-error">[System Error]: ${data.message}</span>\r\n`;
        btnKillTerminal.classList.add('hidden');
      }
    } catch (err) {
      terminalScreen.innerHTML += `<span class="terminal-output-error">[System Error]: Connection failed. ${err.message}</span>\r\n`;
      btnKillTerminal.classList.add('hidden');
    }
  }

  async function pollTerminalOutput() {
    if (!activeTerminalPid) return;

    try {
      const response = await fetch(`/api/terminal/poll/${activeTerminalPid}`);
      const data = await response.json();

      if (data.success) {
        if (data.output) {
          terminalScreen.innerHTML += escapeHtml(data.output);
          terminalScreen.scrollTop = terminalScreen.scrollHeight;
        }

        if (data.exited) {
          terminalScreen.innerHTML += `\r\n<span class="terminal-output-system">[System]: Process terminated. Exit Code: ${data.exitCode}</span>\r\n`;
          stopTerminalUI();
        }
      } else {
        terminalScreen.innerHTML += `\r\n<span class="terminal-output-error">[System Error]: ${data.message}</span>\r\n`;
        stopTerminalUI();
      }
    } catch (err) {
      console.error('Polling error:', err);
    }
  }

  async function sendTerminalInput(e) {
    e.preventDefault();
    if (!activeTerminalPid) return;

    const inputVal = terminalInput.value;
    terminalInput.value = '';

    // Print command input locally
    terminalScreen.innerHTML += `<span class="terminal-output-system">${escapeHtml(inputVal)}</span>\n`;
    terminalScreen.scrollTop = terminalScreen.scrollHeight;

    try {
      await fetch(`/api/terminal/input/${activeTerminalPid}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input: inputVal })
      });
    } catch (err) {
      terminalScreen.innerHTML += `<span class="terminal-output-error">[System Error]: Failed to send input.</span>\r\n`;
    }
  }

  async function killTerminalProcess() {
    if (!activeTerminalPid) return;
    
    stopTerminalUI();

    try {
      await fetch(`/api/terminal/kill/${activeTerminalPid}`, { method: 'POST' });
    } catch (err) {
      console.error('Kill error:', err);
    }
    
    activeTerminalPid = null;
  }

  function stopTerminalUI() {
    if (terminalPollInterval) {
      clearInterval(terminalPollInterval);
      terminalPollInterval = null;
    }
    btnKillTerminal.classList.add('hidden');
    terminalInput.disabled = true;
  }

  function resetTerminalUI() {
    killTerminalProcess();
    terminalActiveState.classList.add('hidden');
    terminalEmptyState.classList.remove('hidden');
    terminalScreen.innerHTML = '';
  }

  function escapeHtml(text) {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // Bind Web Terminal events
  btnStartTerminal.addEventListener('click', startTerminalProcess);
  btnKillTerminal.addEventListener('click', killTerminalProcess);
  terminalInputForm.addEventListener('submit', sendTerminalInput);

  // Helper: Session Check
  async function checkSession() {
    try {
      const response = await fetch('/api/user');
      const data = await response.json();
      if (data.success) {
        enterDashboard(data.username);
      } else {
        exitDashboard();
      }
    } catch (err) {
      exitDashboard();
    }
  }

  // Helper: Transition to Dashboard
  function enterDashboard(username) {
    userDisplayName.textContent = username;
    authSection.classList.add('hidden');
    dashboardSection.classList.remove('hidden');
    showEmptyState();
  }

  // Helper: Transition out of Dashboard
  function exitDashboard() {
    dashboardSection.classList.add('hidden');
    authSection.classList.remove('hidden');
    clearAlerts();
  }

  // Helper: Reset workspace layout
  function showEmptyState() {
    workspaceActiveState.classList.add('hidden');
    workspaceEmptyState.classList.remove('hidden');
    versionInput.value = "";
    versionInputError.classList.add('hidden');
    resetTerminalUI();
  }

  // Helper: Display Form Error Alerts
  function showError(elem, msg) {
    elem.textContent = msg;
    elem.classList.remove('hidden');
  }
});
