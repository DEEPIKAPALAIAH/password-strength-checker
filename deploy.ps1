
$ErrorActionPreference = "Stop"

$deployPath = "C:\JenkinsDeploy"
$python = "$deployPath\.venv\Scripts\python.exe"
$pidFile = "$deployPath\app.pid"

# Create deployment folder
New-Item -ItemType Directory -Force -Path $deployPath | Out-Null

# Copy latest application files
Copy-Item app.py, requirements.txt -Destination $deployPath -Force
Copy-Item templates, static -Destination $deployPath -Recurse -Force

# Create deployment environment if needed
if (!(Test-Path $python)) {
    python -m venv "$deployPath\.venv"
}

# Install application dependencies
& $python -m pip install -r "$deployPath\requirements.txt"

# Stop any existing application using port 5000
$listener = Get-NetTCPConnection -LocalPort 5000 -State Listen -ErrorAction SilentlyContinue

if ($listener) {
    $listener.OwningProcess | Select-Object -Unique | ForEach-Object {
        Stop-Process -Id $_ -Force
    }
    Start-Sleep -Seconds 3
}
$env:JENKINS_NODE_COOKIE = "dontKillMe"
$env:BUILD_ID = "dontKillMe"

# Start the updated application
$newProcess = Start-Process `
    -FilePath $python `
    -ArgumentList "app.py" `
    -WorkingDirectory $deployPath `
    -WindowStyle Hidden `
    -PassThru

Start-Sleep -Seconds 3

if ($newProcess.HasExited) {
    throw "Application failed to start."
}

Set-Content -Path $pidFile -Value $newProcess.Id

Write-Host "Deployment successful! Application running on port 5000."
