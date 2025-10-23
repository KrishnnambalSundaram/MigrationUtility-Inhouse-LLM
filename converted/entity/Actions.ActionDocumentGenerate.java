csharp
using System;
using System.Diagnostics;

class Action
{
    public delegate void Delegate();

    private readonly Action _action;
    private readonly string _resultFileName;
    private readonly byte[] _resultFileBinary;
    private readonly bool _isRoverExplanation;

    public Action(string resultFileName, byte[] resultFileBinary, bool isRoverExplanation)
    {
        _resultFileName = resultFileName;
        _resultFileBinary = resultFileBinary;
        _isRoverExplanation = isRoverExplanation;
        _action = new Action(() =>
        {
            if (string.IsNullOrEmpty(_resultFileName))
                throw new Exception("Result file name cannot be null or empty.");

            try
            {
                Console.WriteLine($"Performing action for document type: {_isRoverExplanation ? "Rover" : string.Empty}");
                // Add your logic here to generate the result file
                byte[] bytes = new byte[0];
                string result = "";
            }
            catch (Exception ex)
            {
                throw;
            }
        });
    }

    public Action(string documentType)
    {
        _resultFileName = $"Result_{documentType}.txt";
        _isRoverExplanation = documentType == "RoverExplanation";
        _action = new Action(() =>
        {
            if (_isRoverExplanation)
            {
                // Perform action for Rover explanation
                Console.WriteLine($"Performing Rover explanation for document type: {_resultFileName}");
                // Add your logic here to generate the result file
                byte[] bytes = new byte[0];
                string result = "";
            }
            else
            {
                // Perform action for other document types
                Console.WriteLine($"Performing action for document type: {_resultFileName}");
                // Add your logic here to generate the result file
                byte[] bytes = new byte[0];
                string result = "";
            }
        });
    }

    public void Execute()
    {
        _action();
    }
}