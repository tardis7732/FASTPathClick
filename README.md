# FASTPathClick

[한국어](README.ko.md) · [English](README.md)

![Release](https://img.shields.io/github/v/release/tardis7732/FASTPathClick) ![MIT](https://img.shields.io/badge/license-MIT-green) ![Windows](https://img.shields.io/badge/Windows-x64-blue) ![Chrome](https://img.shields.io/badge/Chrome-MV3-orange) [![Build](https://github.com/tardis7732/FASTPathClick/actions/workflows/build.yml/badge.svg)](https://github.com/tardis7732/FASTPathClick/actions/workflows/build.yml) ![Downloads](https://img.shields.io/github/downloads/tardis7732/FASTPathClick/total)

Click a Windows path on a webpage to open it in Explorer. For files, Explorer opens the containing folder by default.

**Local processing · No personal data collection** — The extension and helper process paths on your PC and send no chat content, paths or usage history to the developer. Network shares and associated apps may communicate separately.

## Downloads · v1.0.0

| Edition | ZIP | Browse | Setup |
|---|---|---|---|
| 한국어 | [KO ZIP](https://github.com/tardis7732/FASTPathClick/releases/download/v1.0.0/FASTPathClick-v1.0.0-KO.zip) | [packages/KO](https://github.com/tardis7732/FASTPathClick/tree/main/packages/v1.0.0/KO) | [KO.txt](https://github.com/tardis7732/FASTPathClick/blob/main/docs/KO.txt) |
| English | [EN ZIP](https://github.com/tardis7732/FASTPathClick/releases/download/v1.0.0/FASTPathClick-v1.0.0-EN.zip) | [packages/EN](https://github.com/tardis7732/FASTPathClick/tree/main/packages/v1.0.0/EN) | [EN.txt](https://github.com/tardis7732/FASTPathClick/blob/main/docs/EN.txt) |
| Source | [GitHub-Source.zip](https://github.com/tardis7732/FASTPathClick/releases/download/v1.0.0/GitHub-Source.zip) | [main](https://github.com/tardis7732/FASTPathClick/tree/main) | [build.ps1](https://github.com/tardis7732/FASTPathClick/blob/main/build.ps1) |

[GitHub-Source.zip.p7s](https://github.com/tardis7732/FASTPathClick/releases/download/v1.0.0/GitHub-Source.zip.p7s) · [Latest release](https://github.com/tardis7732/FASTPathClick/releases/latest) · [SHA256.txt](https://github.com/tardis7732/FASTPathClick/releases/download/v1.0.0/SHA256.txt) · [C#](https://github.com/tardis7732/FASTPathClick/blob/main/Host.cs) · [Chrome](https://github.com/tardis7732/FASTPathClick/tree/main/extension) · [Install](https://github.com/tardis7732/FASTPathClick/tree/main/installers) · [Uninstall](https://github.com/tardis7732/FASTPathClick/blob/main/Uninstall.cmd)

<img src="docs/en.png" width="320" alt="FASTPathClick"> <img src="docs/sites-en.png" width="320" alt="Sites">

## Installation

Requires Windows x64, Chrome and .NET Framework 4.6.2 or later. **Install.cmd alone is insufficient.**

1. Release binaries use a self-signed Local Test certificate without public trust. CI builds are unsigned. Compare `Get-FileHash .\FASTPathClick-v1.0.0-EN.zip` in PowerShell with SHA256.txt. A standalone installer was previously quarantined for an unknown reason. Stop if security software flags a file.
2. Extract the entire ZIP and run `Install.cmd` as a standard user.
3. Enable Developer mode at `chrome://extensions`, choose **Load unpacked**, select `%LOCALAPPDATA%\FASTPathClick\extension` and refresh the page.

If the install path changed, load the new folder in Chrome. Reloading alone keeps the old path. **Update or switch languages** by installing the new package and reloading the extension and the page. Both editions share an ID and installation directory, so one replaces the other.

**Uninstall** by removing the extension from Chrome and running the package’s `Uninstall.cmd`.

## Site settings

Google Chat and Gmail are listed by default, including their chat frames, with Live enabled. Choose **All websites** and grant Chrome access to scan the main document of other HTTP and HTTPS pages. Turn it off to scan only saved sites.

Use **Sites** to add the current site, enter an address, remove a site or restore access. Entries match scheme and host across ports and paths. Subdomains are separate. Refresh open tabs after changing scope.

**Live on all sites** monitors every site in scope without expanding access. Turn it off to use individual Live checks. New pages and URL changes trigger scans even with Live off. Enable Live for delayed content or new messages at the same URL. Other sites’ embedded frames, editing areas, existing links, code blocks and Chrome-restricted pages are excluded.

## Usage and limits

**Path highlight** changes only the background. Choose green, blue, purple, hot pink, gray or **None**. Paths remain clickable with their original text color. The popup and highlights follow the browser’s light or dark preference.

Enable **Open files directly** in the popup to open any file type through Windows. Files may require an associated app. Common executable and script types prompt before opening. Other files may also run code. UNC shares prompt before connecting. Only open trusted paths. Long paths are attempted, subject to Windows and application support. Formatting that splits a path can prevent detection.

```text
C:\Projects\Shots
"C:\My Shots\preview.mov"
file:///C:/Projects/notes.pdf
\\server\share\shots
```

## Permissions and privacy

**Local processing · No personal data collection** — The extension and helper process paths on your PC and send no chat content, paths or usage history to the developer. Network shares and associated apps may communicate separately.

The extension inspects page text within the configured scope. Chrome storage keeps the site list, Live switches and preferences locally. activeTab reads the current site when you open the popup. scripting registers scripts on granted sites. nativeMessaging passes the clicked path and opening preference to the local helper. Windows may authenticate to network shares. Removing a default site stops scanning in selected mode but does not remove the built-in Chrome permission.

## Source layout and build

Run from the source root on Windows with the 64-bit .NET Framework C# compiler installed. Both ZIPs appear in dist.

```powershell
.\build.ps1
```

- `extension/` · Chrome MV3
- `Host.cs`, `host.json` · Native Messaging
- `en.json`, `installers/`, `docs/` · Translations, installers and guides
- `packages/v1.0.0/` · Unpacked builds in the repository only

## FAQ

**Why does a folder open?** Check the popup switch. Direct opening is off by default.

**Helper unavailable?** Reinstall the complete package and reload the extension.

[MIT License](LICENSE) · [Code signing policy & security](SECURITY.md) · [Privacy](PRIVACY.md) · [Contributing](CONTRIBUTING.md)

Independent project unaffiliated with Google.

