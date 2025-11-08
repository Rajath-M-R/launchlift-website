# Create necessary directories
$directories = @(
    "launchlift\assets\css",
    "launchlift\assets\js",
    "launchlift\pages"
)

foreach ($dir in $directories) {
    if (-not (Test-Path $dir)) {
        New-Item -ItemType Directory -Path $dir -Force | Out-Null
    }
}

# Move and rename files
$filesToMove = @{
    "landing.html" = "launchlift\index.html"
    "market.html" = "launchlift\pages\market-analysis.html"
    "execution.html" = "launchlift\pages\strategy-execution.html"
    "js\main.js" = "launchlift\assets\js\app.js"
    "js\market.js" = "launchlift\assets\js\market-analysis.js"
    "js\execution.js" = "launchlift\assets\js\strategy-execution.js"
    "css\styles.css" = "launchlift\assets\css\styles.css"
}

foreach ($file in $filesToMove.GetEnumerator()) {
    if (Test-Path $file.Key) {
        Move-Item -Path $file.Key -Destination $file.Value -Force
    }
}

# Update references in HTML files
$htmlFiles = @(
    "launchlift\index.html",
    "launchlift\pages\market-analysis.html",
    "launchlift\pages\strategy-execution.html"
)

foreach ($file in $htmlFiles) {
    if (Test-Path $file) {
        $content = Get-Content $file -Raw
        
        # Update CSS reference
        $content = $content -replace 'href="css/styles.css"', 'href="assets/css/styles.css"'
        
        # Update JS references
        $content = $content -replace 'src="js/main.js"', 'src="assets/js/app.js"'
        $content = $content -replace 'src="js/market.js"', 'src="assets/js/market-analysis.js"'
        $content = $content -replace 'src="js/execution.js"', 'src="assets/js/strategy-execution.js"'
        
        # Update internal links
        $content = $content -replace 'href="landing.html"', 'href="index.html"'
        $content = $content -replace 'href="market.html"', 'href="pages/market-analysis.html"'
        $content = $content -replace 'href="execution.html"', 'href="pages/strategy-execution.html"'
        
        # Save the updated content
        $content | Set-Content $file -NoNewline
    }
}

Write-Host "Reorganization complete. New structure:"
Get-ChildItem -Recurse -Path "launchlift" | Select-Object FullName | Format-Table -HideTableHeaders
