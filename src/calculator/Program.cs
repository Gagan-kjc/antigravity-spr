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