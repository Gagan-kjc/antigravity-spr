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