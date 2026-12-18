# 구글챗 경로바로열기

[한국어](README.ko.md) · [English](README.md)

![Release](https://img.shields.io/github/v/release/tardis7732/GoogleChatPathOpener) ![MIT](https://img.shields.io/badge/license-MIT-green) ![Windows](https://img.shields.io/badge/Windows-x64-blue) ![Chrome](https://img.shields.io/badge/Chrome-MV3-orange) [![Build](https://github.com/tardis7732/GoogleChatPathOpener/actions/workflows/build.yml/badge.svg)](https://github.com/tardis7732/GoogleChatPathOpener/actions/workflows/build.yml) ![Downloads](https://img.shields.io/github/downloads/tardis7732/GoogleChatPathOpener/total)

Google Chat에 올라온 Windows 폴더를 클릭해 탐색기로 엽니다. 파일은 기본적으로 상위 폴더가 열립니다.

## 다운로드 · v1

| 언어 | ZIP | 파일 보기 | 설치 |
|---|---|---|---|
| 한국어 | [KO ZIP](https://github.com/tardis7732/GoogleChatPathOpener/releases/download/v1/GoogleChatPathOpener-v1-KO.zip) | [packages/KO](https://github.com/tardis7732/GoogleChatPathOpener/tree/main/packages/v1/KO) | [KO.txt](https://github.com/tardis7732/GoogleChatPathOpener/blob/main/docs/KO.txt) |
| English | [EN ZIP](https://github.com/tardis7732/GoogleChatPathOpener/releases/download/v1/GoogleChatPathOpener-v1-EN.zip) | [packages/EN](https://github.com/tardis7732/GoogleChatPathOpener/tree/main/packages/v1/EN) | [EN.txt](https://github.com/tardis7732/GoogleChatPathOpener/blob/main/docs/EN.txt) |
| 소스 | [GitHub-Source.zip](https://github.com/tardis7732/GoogleChatPathOpener/releases/download/v1/GitHub-Source.zip) | [main](https://github.com/tardis7732/GoogleChatPathOpener/tree/main) | [build.ps1](https://github.com/tardis7732/GoogleChatPathOpener/blob/main/build.ps1) |

[Latest release](https://github.com/tardis7732/GoogleChatPathOpener/releases/latest) · [SHA256.txt](https://github.com/tardis7732/GoogleChatPathOpener/releases/download/v1/SHA256.txt) · [C#](https://github.com/tardis7732/GoogleChatPathOpener/blob/main/Host.cs) · [Chrome](https://github.com/tardis7732/GoogleChatPathOpener/tree/main/extension) · [Install](https://github.com/tardis7732/GoogleChatPathOpener/tree/main/installers) · [Uninstall](https://github.com/tardis7732/GoogleChatPathOpener/blob/main/Uninstall.cmd)

![경로와 설정 예시](docs/ko.png)

## 설치

Windows x64, Chrome, .NET Framework가 필요합니다. **Install.cmd만으로는 설치할 수 없습니다.**

1. 원본 실행 파일은 Local Test 자체 서명이며 공인 서명이 아닙니다. 자동 빌드는 미서명입니다. PowerShell에서 `Get-FileHash .\GoogleChatPathOpener-v1-KO.zip` 결과를 SHA256.txt와 비교하세요. 과거 별도 설치 파일이 격리된 원인은 미확인입니다. 보안 경고가 뜨면 중단하세요.
2. ZIP 전체를 풀고 일반 사용자로 `Install.cmd`를 실행하세요.
3. `chrome://extensions`에서 개발자 모드를 켜고 **압축해제된 확장 프로그램을 로드합니다**로 `%LOCALAPPDATA%\VfxChatFolders\extension`을 선택한 뒤 채팅을 새로고침하세요.

**업데이트 및 언어 변경** 시 새 패키지를 설치하고 확장 프로그램과 채팅을 새로고침하세요. 두 언어판은 설치 위치와 ID가 같아 서로 교체됩니다.

**삭제** 시 Chrome에서 확장 프로그램을 제거하고 패키지의 `Uninstall.cmd`를 실행하세요.

## 사용법과 제한

팝업에서 **파일 바로 열기**를 켜면 지원 파일을 기본 앱으로 엽니다. UNC 공유는 연결 전에 확인을 요청합니다. 신뢰하는 경로만 여세요. 260자 이상은 지원하지 않으며 서식으로 나뉜 경로는 인식하지 못할 수 있습니다.

```text
C:\Projects\Shots
"C:\My Shots\preview.mov"
file:///C:/Projects/notes.pdf
\\server\share\shots
```

**바로 열기 지원 형식**

MOV MP4 M4V MXF AVI MKV WEBM WMV MPG MPEG M2TS MP3 WAV AIF AIFF FLAC M4A AAC OGG JPG JPEG PNG GIF WEBP TIF TIFF BMP EXR DPX HEIC PSD PSB AI PDF TXT DOCX XLSX PPTX AEP PRPROJ

## 권한과 개인정보

Google Chat과 Gmail의 지원 채팅 프레임에서 표시된 텍스트를 읽습니다. storage는 설정을 로컬에 저장하고 nativeMessaging은 선택한 경로와 설정을 C# 도우미로 전달합니다. 설치 시 현재 사용자 레지스트리에 도우미를 등록합니다. 공유 서버에 Windows 인증 정보가 전달될 수 있습니다.

## 소스 구조와 빌드

Windows에서 .NET Framework 64비트 C# 컴파일러가 설치된 환경으로 소스 루트에서 실행하세요. 두 언어 ZIP은 dist에 생성됩니다.

```powershell
.\build.ps1
```

- `extension/` · Chrome MV3
- `Host.cs`, `host.json` · Native Messaging
- `en.json`, `installers/`, `docs/` · 번역, 설치 스크립트, 안내서
- `packages/v1/` · 저장소에만 포함된 완성본

## FAQ

**파일 대신 폴더가 열리나요?** 바로 열기 설정을 확인하세요. 목록 밖의 파일이나 재분석 지점 파일은 상위 폴더로 열립니다.

**도우미 연결에 실패하나요?** 전체 패키지를 다시 설치하고 확장 프로그램을 새로고침하세요.

[MIT License](LICENSE) · [Code signing policy & security](SECURITY.md) · [Privacy](PRIVACY.md) · [Contributing](CONTRIBUTING.md)

Google과 제휴하지 않은 독립 프로젝트입니다.

