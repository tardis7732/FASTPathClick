$ErrorActionPreference='Stop'
Set-Location $PSScriptRoot
git archive --format=zip -o dist/GitHub-Source.zip HEAD -- . ':(exclude)packages'
if($LASTEXITCODE){throw 'Source archive failed'}
Get-ChildItem dist/FASTPathClick-v1.0.0-*.zip,dist/GitHub-Source.zip | Sort-Object Name | ForEach-Object {
  "$((Get-FileHash $_).Hash)  $($_.Name)"
} | Set-Content dist/SHA256.txt -Encoding ascii

