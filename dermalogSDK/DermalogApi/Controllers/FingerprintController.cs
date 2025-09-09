using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("[controller]")]
public class FingerprintController : ControllerBase
{
    private readonly DermalogService _dermalog;

    public FingerprintController(DermalogService dermalog)
    {
        _dermalog = dermalog;
    }

    [HttpGet("init")]
    public IActionResult Init() => Ok(_dermalog.Init());

    [HttpGet("open")]
    public IActionResult Open() => Ok(_dermalog.OpenScanner());

    [HttpGet("capture")]
    public IActionResult Capture()
    {
        try
        {
            var image = _dermalog.CaptureFingerprint();
            
            return File(image, "application/octet-stream", "fingerprint.raw");
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [HttpGet("close")]
    public IActionResult Close() => Ok(_dermalog.CloseScanner());
}
