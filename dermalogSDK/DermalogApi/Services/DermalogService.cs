using System;
using System.Runtime.InteropServices;

public class DermalogService
{
    [DllImport("DermalogLF.dll", CallingConvention = CallingConvention.StdCall)]
    private static extern int LF_Init();

    [DllImport("DermalogLFScanAPI.dll", CallingConvention = CallingConvention.StdCall)]
    private static extern int LFScan_OpenScanner();

    [DllImport("DermalogLFScanAPI.dll", CallingConvention = CallingConvention.StdCall)]
    private static extern int LFScan_Capture(byte[] buffer, int timeout);

    [DllImport("DermalogLFScanAPI.dll", CallingConvention = CallingConvention.StdCall)]
    private static extern int LFScan_CloseScanner();

    public string Init()
    {
        int result = LF_Init();
         Console.WriteLine($"Initialisation SDK: Code {result}");
        return $"Initialisation SDK: Code {result}";
    }

    public string OpenScanner()
    {
        int result = LFScan_OpenScanner();
        return $"Ouverture Scanner: Code {result}";
    }

    public byte[] CaptureFingerprint()
    {
        var buffer = new byte[500 * 500]; // Exemple: taille d'image
        int result = LFScan_Capture(buffer, 5000); // timeout = 5 sec

        if (result != 0)
            throw new Exception($"Erreur capture (code {result})");

        return buffer;
    }

    public string CloseScanner()
    {
        int result = LFScan_CloseScanner();
        return $"Fermeture Scanner: Code {result}";
    }
}
