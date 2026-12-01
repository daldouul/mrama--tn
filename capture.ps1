$files = Get-ChildItem -Path . -Filter *.html -Recurse | Where-Object { $_.FullName -notmatch "\\screenshots\\" }
$chromePath = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$outDir = "C:\Users\rayen\.gemini\antigravity\scratch\mrama-tn\screenshots"

if (-Not (Test-Path -Path $outDir)) {
    New-Item -ItemType Directory -Path $outDir
}

foreach ($f in $files) {
    # Generate an output file name based on relative path
    # e.g. "chef\dashboard.html" -> "chef_dashboard.png"
    $relPath = $f.FullName.Substring((Get-Location).Path.Length + 1)
    $baseName = $relPath -replace "\\", "_" -replace ".html$", ""
    $outPath = Join-Path -Path $outDir -ChildPath "$baseName.png"
    
    Write-Host "Capturing $($f.FullName) to $outPath"
    $url = "file:///$($f.FullName -replace '\\', '/')"
    
    $proc = Start-Process -FilePath $chromePath -ArgumentList "--headless", "--disable-gpu", "--window-size=1280,800", "--screenshot=$outPath", "`"$url`"" -NoNewWindow -PassThru -Wait
}
Write-Host "Done!"
