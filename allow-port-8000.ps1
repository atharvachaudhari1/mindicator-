# Run this script as Administrator (right-click -> Run with PowerShell as Admin)
# Allows port 8000 so the TraceRoots backend can accept connections.

$ruleName = "TraceRoots Backend (Port 8000)"
$existing = netsh advfirewall firewall show rule name="$ruleName" 2>$null
if ($LASTEXITCODE -eq 0) {
  Write-Host "Rule '$ruleName' already exists." -ForegroundColor Yellow
  exit 0
}

netsh advfirewall firewall add rule name="$ruleName" dir=in action=allow protocol=TCP localport=8000
if ($LASTEXITCODE -eq 0) {
  Write-Host "Firewall rule added. Port 8000 is now allowed." -ForegroundColor Green
} else {
  Write-Host "Failed. Make sure you ran this script as Administrator." -ForegroundColor Red
}
