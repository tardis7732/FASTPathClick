# Google Chat Path Opener

[한국어](README.ko.md) · [English](README.md)

![Release](https://img.shields.io/github/v/release/tardis7732/GoogleChatPathOpener) ![MIT](https://img.shields.io/badge/license-MIT-green) ![Windows](https://img.shields.io/badge/Windows-x64-blue) ![Chrome](https://img.shields.io/badge/Chrome-MV3-orange) [![Build](https://github.com/tardis7732/GoogleChatPathOpener/actions/workflows/build.yml/badge.svg)](https://github.com/tardis7732/GoogleChatPathOpener/actions/workflows/build.yml) ![Downloads](https://img.shields.io/github/downloads/tardis7732/GoogleChatPathOpener/total)

Click a Windows path in Google Chat to open it in Explorer. For files, Explorer opens the containing folder by default.

**Local processing · No personal data collection** — The extension and helper process paths on your PC and send no chat content, paths or usage history to the developer. Network shares and associated apps may communicate separately.

## Downloads · v1

| Edition | ZIP | Browse | Setup |
|---|---|---|---|
| 한국어 | [KO ZIP](https://github.com/tardis7732/GoogleChatPathOpener/releases/download/v1/GoogleChatPathOpener-v1-KO.zip) | [packages/KO](https://github.com/tardis7732/GoogleChatPathOpener/tree/main/packages/v1/KO) | [KO.txt](https://github.com/tardis7732/GoogleChatPathOpener/blob/main/docs/KO.txt) |
| English | [EN ZIP](https://github.com/tardis7732/GoogleChatPathOpener/releases/download/v1/GoogleChatPathOpener-v1-EN.zip) | [packages/EN](https://github.com/tardis7732/GoogleChatPathOpener/tree/main/packages/v1/EN) | [EN.txt](https://github.com/tardis7732/GoogleChatPathOpener/blob/main/docs/EN.txt) |
| Source | [GitHub-Source.zip](https://github.com/tardis7732/GoogleChatPathOpener/releases/download/v1/GitHub-Source.zip) | [main](https://github.com/tardis7732/GoogleChatPathOpener/tree/main) | [build.ps1](https://github.com/tardis7732/GoogleChatPathOpener/blob/main/build.ps1) |

[GitHub-Source.zip.p7s](https://github.com/tardis7732/GoogleChatPathOpener/releases/download/v1/GitHub-Source.zip.p7s) · [Latest release](https://github.com/tardis7732/GoogleChatPathOpener/releases/latest) · [SHA256.txt](https://github.com/tardis7732/GoogleChatPathOpener/releases/download/v1/SHA256.txt) · [C#](https://github.com/tardis7732/GoogleChatPathOpener/blob/main/Host.cs) · [Chrome](https://github.com/tardis7732/GoogleChatPathOpener/tree/main/extension) · [Install](https://github.com/tardis7732/GoogleChatPathOpener/tree/main/installers) · [Uninstall](https://github.com/tardis7732/GoogleChatPathOpener/blob/main/Uninstall.cmd)

![Chat paths and settings](docs/en.png)

## Installation

Requires Windows x64, Chrome and .NET Framework. **Install.cmd alone is insufficient.**

1. Release binaries use a self-signed Local Test certificate without public trust. CI builds are unsigned. Compare `Get-FileHash .\GoogleChatPathOpener-v1-EN.zip` in PowerShell with SHA256.txt. A standalone installer was previously quarantined for an unknown reason. Stop if security software flags a file.
2. Extract the entire ZIP and run `Install.cmd` as a standard user.
3. Enable Developer mode at `chrome://extensions`, choose **Load unpacked**, select `%LOCALAPPDATA%\GoogleChatPathOpener\extension` and refresh Chat.

If the install path changed, load the new folder in Chrome. Reloading alone keeps the old path. **Update or switch languages** by installing the new package and reloading the extension and Chat. Both editions share an ID and installation directory, so one replaces the other.

**Uninstall** by removing the extension from Chrome and running the package’s `Uninstall.cmd`.

## Usage and limits

Enable **Open files directly** in the popup to open any file type through Windows. Files may require an associated app. Common executable and script types prompt before opening. Other files may also run code. UNC shares prompt before connecting. Only open trusted paths. Paths of 260 characters or more are rejected. Formatting that splits a path can prevent detection.

```text
C:\Projects\Shots
"C:\My Shots\preview.mov"
file:///C:/Projects/notes.pdf
\\server\share\shots
```

## Permissions and privacy

**Local processing · No personal data collection** — The extension and helper process paths on your PC and send no chat content, paths or usage history to the developer. Network shares and associated apps may communicate separately.

Scripts inspect visible text in Google Chat and matching Gmail chat frames. storage saves the preference locally. nativeMessaging sends the selected path and setting to the C# helper registered under the current user’s registry by the installer. Windows may authenticate to a share server.

## Source layout and build

Run from the source root on Windows with the 64-bit .NET Framework C# compiler installed. Both ZIPs appear in dist.

```powershell
.\build.ps1
```

- `extension/` · Chrome MV3
- `Host.cs`, `host.json` · Native Messaging
- `en.json`, `installers/`, `docs/` · Translations, installers and guides
- `packages/v1/` · Unpacked builds in the repository only

## FAQ

**Why does a folder open?** Check the popup switch. Direct opening is off by default.

**Helper unavailable?** Reinstall the complete package and reload the extension.

[MIT License](LICENSE) · [Code signing policy & security](SECURITY.md) · [Privacy](PRIVACY.md) · [Contributing](CONTRIBUTING.md)

Independent project unaffiliated with Google.

