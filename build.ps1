$ErrorActionPreference='Stop'
Set-Location $PSScriptRoot
$csc="$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
$translations=Get-Content en.json -Raw -Encoding UTF8 | ConvertFrom-Json
foreach($lang in 'KO','EN'){
 $folder="dist\$lang"
 New-Item -ItemType Directory -Force "$folder\extension" | Out-Null
 Copy-Item extension\* "$folder\extension"
 Copy-Item Host.cs,host.json,Uninstall.cmd $folder
 if($lang -eq 'EN'){
  foreach($file in (Get-ChildItem "$folder\extension\*.js","$folder\extension\*.html","$folder\extension\manifest.json","$folder\Host.cs")){
   $text=Get-Content $file.FullName -Raw -Encoding UTF8
   foreach($pair in $translations.PSObject.Properties){$text=$text.Replace($pair.Name,$pair.Value)}
   [IO.File]::WriteAllText($file.FullName,$text,[Text.UTF8Encoding]::new($false))
  }
 }
 & $csc /nologo /codepage:65001 /target:winexe /win32manifest:app.manifest "/out:$folder\FASTPathClick.exe" /reference:System.Web.Extensions.dll /reference:System.Windows.Forms.dll "$folder\Host.cs"
 if($LASTEXITCODE){throw 'Helper build failed'}
 Copy-Item "installers\$lang.cmd" "$folder\Install.cmd"
 Copy-Item "docs\$lang.txt" "$folder\README.txt"
 Compress-Archive -Path "$folder\extension","$folder\FASTPathClick.exe","$folder\host.json","$folder\Install.cmd","$folder\Uninstall.cmd","$folder\README.txt" -DestinationPath "dist\FASTPathClick-v1.0.0-$lang.zip" -Force
}
