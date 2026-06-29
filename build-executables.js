const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const workspaceDir = __dirname;
const srcDir = path.join(workspaceDir, 'src');
const downloadsDir = path.join(workspaceDir, 'public', 'downloads');

// Make sure output and downloads dirs exist
if (!fs.existsSync(srcDir)) fs.mkdirSync(srcDir, { recursive: true });
if (!fs.existsSync(downloadsDir)) fs.mkdirSync(downloadsDir, { recursive: true });

// Define the 4 C# projects
const projects = {
  calculator: {
    csproj: `
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>net9.0</TargetFramework>
    <ImplicitUsings>enable</ImplicitUsings>
    <Nullable>enable</Nullable>
    <PublishSingleFile>true</PublishSingleFile>
    <SelfContained>false</SelfContained>
  </PropertyGroup>
</Project>
`,
    program: `
using System;

namespace CalculatorApp
{
    class Program
    {
        static void Main(string[] args)
        {
            try { Console.Clear(); } catch {}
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
}
`
  },
  file_reader: {
    csproj: `
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>net9.0</TargetFramework>
    <ImplicitUsings>enable</ImplicitUsings>
    <Nullable>enable</Nullable>
    <PublishSingleFile>true</PublishSingleFile>
    <SelfContained>false</SelfContained>
  </PropertyGroup>
</Project>
`,
    program: `
using System;
using System.IO;

namespace FileReaderApp
{
    class Program
    {
        static void Main(string[] args)
        {
            try { Console.Clear(); } catch {}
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
                Console.WriteLine($"Warning: '{fileName}' not found. Initializing a new default configuration file...");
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
}
`
  },
  logger: {
    csproj: `
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>net9.0</TargetFramework>
    <ImplicitUsings>enable</ImplicitUsings>
    <Nullable>enable</Nullable>
    <PublishSingleFile>true</PublishSingleFile>
    <SelfContained>false</SelfContained>
  </PropertyGroup>
</Project>
`,
    program: `
using System;
using System.Collections.Generic;
using System.Threading;

namespace LoggerApp
{
    class Program
    {
        static void Main(string[] args)
        {
            try { Console.Clear(); } catch {}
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
}
`
  },
  cleaner: {
    csproj: `
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>net9.0</TargetFramework>
    <ImplicitUsings>enable</ImplicitUsings>
    <Nullable>enable</Nullable>
    <PublishSingleFile>true</PublishSingleFile>
    <SelfContained>false</SelfContained>
  </PropertyGroup>
</Project>
`,
    program: `
using System;
using System.IO;

namespace CleanerApp
{
    class Program
    {
        static void Main(string[] args)
        {
            try { Console.Clear(); } catch {}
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
                    File.WriteAllText(Path.Combine(safeTempDir, $"temp_file_{i}.tmp"), $"Unnecessary system cache log metadata #{i}");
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
}
`
  }
};

// Write files and compile
for (const [name, files] of Object.entries(projects)) {
  const projectPath = path.join(srcDir, name);
  if (!fs.existsSync(projectPath)) fs.mkdirSync(projectPath, { recursive: true });

  fs.writeFileSync(path.join(projectPath, `${name}.csproj`), files.csproj.trim());
  fs.writeFileSync(path.join(projectPath, 'Program.cs'), files.program.trim());
  console.log(`Wrote C# project files for ${name}...`);

  // Compile using dotnet publish
  try {
    console.log(`Compiling and publishing ${name} to ${downloadsDir}...`);
    execSync(`dotnet publish "${path.join(projectPath, `${name}.csproj`)}" -c Release -o "${downloadsDir}" -p:PublishSingleFile=true --self-contained false`, {
      stdio: 'inherit'
    });
    console.log(`Successfully compiled ${name}! Saved to public/downloads/`);
  } catch (error) {
    console.error(`Error compiling project ${name}:`, error.message);
    process.exit(1);
  }
}

console.log('All 4 C# executables compiled and saved successfully!');
