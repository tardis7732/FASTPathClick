@echo off
setlocal
set "dest=%LOCALAPPDATA%\FASTPathClick"
if not exist "%dest%\extension" mkdir "%dest%\extension" || goto fail
copy /y "%~dp0extension\icon*.png" "%dest%\extension\" >nul || goto fail
copy /y "%~dp0extension\*.html" "%dest%\extension\" >nul || goto fail
copy /y "%~dp0extension\*.css" "%dest%\extension\" >nul || goto fail
copy /y "%~dp0extension\*.js" "%dest%\extension\" >nul || goto fail
copy /y "%~dp0extension\manifest.json" "%dest%\extension\" >nul || goto fail
copy /y "%~dp0FASTPathClick.exe" "%dest%\" >nul || goto fail
copy /y "%~dp0host.json" "%dest%\" >nul || goto fail
reg add "HKCU\Software\Google\Chrome\NativeMessagingHosts\fastpathclick" /ve /t REG_SZ /d "%dest%\host.json" /f || goto fail
echo Chrome - Developer mode - Load unpacked
echo %dest%\extension
echo Open chrome://extensions and refresh the page.
pause
exit /b 0
:fail
echo Installation failed.
pause
exit /b 1



