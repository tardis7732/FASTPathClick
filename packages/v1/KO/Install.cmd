@echo off
chcp 65001 >nul
setlocal
set "dest=%LOCALAPPDATA%\GoogleChatPathOpener"
if not exist "%dest%\extension" mkdir "%dest%\extension" || goto fail
copy /y "%~dp0extension\icon*.png" "%dest%\extension\" >nul || goto fail
copy /y "%~dp0extension\*.html" "%dest%\extension\" >nul || goto fail
copy /y "%~dp0extension\*.css" "%dest%\extension\" >nul || goto fail
copy /y "%~dp0extension\*.js" "%dest%\extension\" >nul || goto fail
copy /y "%~dp0extension\manifest.json" "%dest%\extension\" >nul || goto fail
copy /y "%~dp0GoogleChatPathOpener.exe" "%dest%\" >nul || goto fail
copy /y "%~dp0host.json" "%dest%\" >nul || goto fail
reg add "HKCU\Software\Google\Chrome\NativeMessagingHosts\googlechatpathopener" /ve /t REG_SZ /d "%dest%\host.json" /f || goto fail
echo Chrome에서 개발자 모드를 켜고 아래 폴더를 불러오세요.
echo %dest%\extension
echo chrome://extensions 에서 확장 프로그램을 등록한 후 구글챗을 새로고침하세요.
pause
exit /b 0
:fail
echo 설치에 실패했습니다.
pause
exit /b 1


