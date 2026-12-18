@echo off
setlocal
set "dest=%LOCALAPPDATA%\GoogleChatPathOpener"
reg delete "HKCU\Software\Google\Chrome\NativeMessagingHosts\googlechatpathopener" /f
for %%F in (extension\icon16.png extension\icon24.png extension\icon32.png extension\icon48.png extension\icon128.png extension\chat.js extension\paths.js extension\popup.html extension\popup.js extension\chat.css extension\worker.js extension\manifest.json GoogleChatPathOpener.exe host.json) do if exist "%dest%\%%F" del /q "%dest%\%%F"
rd "%dest%\extension"
rd "%dest%"
pause


