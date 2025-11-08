# Update references in HTML files
$htmlFiles = @(
    "launchlift\index.html",
    "launchlift\views\market-analysis.html",
    "launchlift\views\strategy-execution.html"
)

foreach ($file in $htmlFiles) {
    if (Test-Path $file) {
        $content = Get-Content $file -Raw
        
        # Update CSS references
        $content = $content -replace 'assets/css', 'static/styles'
        
        # Update JS references
        $content = $content -replace 'assets/js', 'static/scripts'
        
        # Update internal links
        $content = $content -replace 'pages/', 'views/'
        
        # Save the updated content
        $content | Set-Content $file -NoNewline
    }
}

# Rename directories
if (Test-Path "launchlift\static\css") {
    Rename-Item -Path "launchlift\static\css" -NewName "styles"
}

if (Test-Path "launchlift\static\js") {
    Rename-Item -Path "launchlift\static\js" -NewName "scripts"
}

Write-Host "References updated and directories renamed successfully."
