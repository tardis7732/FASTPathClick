$ErrorActionPreference='Stop'
Set-Location $PSScriptRoot
git archive --format=zip -o dist/GitHub-Source.zip HEAD -- . ':(exclude)packages'
if($LASTEXITCODE){throw 'Source archive failed'}
Get-ChildItem dist/*.zip | Sort-Object Name | ForEach-Object {
  "$((Get-FileHash $_).Hash)  $($_.Name)"
} | Set-Content dist/SHA256.txt -Encoding ascii
