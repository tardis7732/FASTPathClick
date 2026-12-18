$ErrorActionPreference='Stop'
Set-Location $PSScriptRoot
foreach($l in 'KO','EN'){
& "$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319\csc.exe" /nologo /codepage:65001 /main:CheckPaths /win32manifest:app.manifest /reference:System.Web.Extensions.dll /reference:System.Windows.Forms.dll /out:dist/check.exe "dist/$l/Host.cs" test-long.cs
if($LASTEXITCODE){throw 'compile'}
./dist/check.exe dist/long
if($LASTEXITCODE){throw 'paths'}
}
