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