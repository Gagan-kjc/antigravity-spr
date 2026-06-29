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
                    File.WriteAllText(fileName, "## App Configuration Settings\nTheme=Dark\nLogLevel=Debug\nVersion=1.1.0\nStatus=Active");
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