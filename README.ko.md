# FASTPathClick

[한국어](README.ko.md) · [English](README.md)

![Release](https://img.shields.io/github/v/release/tardis7732/FASTPathClick) ![MIT](https://img.shields.io/badge/license-MIT-green) ![Windows](https://img.shields.io/badge/Windows-x64-blue) ![Chrome](https://img.shields.io/badge/Chrome-MV3-orange) [![Build](https://github.com/tardis7732/FASTPathClick/actions/workflows/build.yml/badge.svg)](https://github.com/tardis7732/FASTPathClick/actions/workflows/build.yml) ![Downloads](https://img.shields.io/github/downloads/tardis7732/FASTPathClick/total)

웹페이지의 Windows 폴더 경로를 클릭해 탐색기로 엽니다. 파일은 기본적으로 상위 폴더가 열립니다.

**로컬 처리 · 개인정보 수집 없음** — 이 확장 프로그램과 도우미는 PC에서 경로를 처리하며 채팅 내용, 파일 경로, 사용 기록을 개발자에게 보내지 않습니다. 네트워크 공유와 연결 앱의 통신은 별개입니다.

## 다운로드 · v1.0.0

| 언어 | ZIP | 파일 보기 | 설치 |
|---|---|---|---|
| 한국어 | [KO ZIP](https://github.com/tardis7732/FASTPathClick/releases/download/v1.0.0/FASTPathClick-v1.0.0-KO.zip) | [packages/KO](https://github.com/tardis7732/FASTPathClick/tree/main/packages/v1.0.0/KO) | [KO.txt](https://github.com/tardis7732/FASTPathClick/blob/main/docs/KO.txt) |
| English | [EN ZIP](https://github.com/tardis7732/FASTPathClick/releases/download/v1.0.0/FASTPathClick-v1.0.0-EN.zip) | [packages/EN](https://github.com/tardis7732/FASTPathClick/tree/main/packages/v1.0.0/EN) | [EN.txt](https://github.com/tardis7732/FASTPathClick/blob/main/docs/EN.txt) |
| 소스 | [GitHub-Source.zip](https://github.com/tardis7732/FASTPathClick/releases/download/v1.0.0/GitHub-Source.zip) | [main](https://github.com/tardis7732/FASTPathClick/tree/main) | [build.ps1](https://github.com/tardis7732/FASTPathClick/blob/main/build.ps1) |

[GitHub-Source.zip.p7s](https://github.com/tardis7732/FASTPathClick/releases/download/v1.0.0/GitHub-Source.zip.p7s) · [Latest release](https://github.com/tardis7732/FASTPathClick/releases/latest) · [SHA256.txt](https://github.com/tardis7732/FASTPathClick/releases/download/v1.0.0/SHA256.txt) · [C#](https://github.com/tardis7732/FASTPathClick/blob/main/Host.cs) · [Chrome](https://github.com/tardis7732/FASTPathClick/tree/main/extension) · [Install](https://github.com/tardis7732/FASTPathClick/tree/main/installers) · [Uninstall](https://github.com/tardis7732/FASTPathClick/blob/main/Uninstall.cmd)

<img src="docs/ko.png" width="320" alt="FASTPathClick"> <img src="docs/sites-ko.png" width="320" alt="Sites">

## 설치

Windows x64, Chrome, .NET Framework 4.6.2 이상이 필요합니다. **Install.cmd만으로는 설치할 수 없습니다.**

1. 배포 실행 파일은 Local Test 자체 서명이며 공인 서명이 아닙니다. 자동 빌드는 미서명입니다. PowerShell에서 `Get-FileHash .\FASTPathClick-v1.0.0-KO.zip` 결과를 SHA256.txt와 비교하세요. 과거 별도 설치 파일이 격리된 원인은 미확인입니다. 보안 경고가 뜨면 중단하세요.
2. ZIP 전체를 풀고 일반 사용자로 `Install.cmd`를 실행하세요.
3. `chrome://extensions`에서 개발자 모드를 켜고 **압축해제된 확장 프로그램을 로드합니다**로 `%LOCALAPPDATA%\FASTPathClick\extension`을 선택한 뒤 페이지를 새로고침하세요.

설치 경로가 변경된 경우 새 폴더를 Chrome에 다시 등록하세요. 새로고침만으로는 경로가 바뀌지 않습니다. **업데이트 및 언어 변경** 시 새 패키지를 설치하고 확장 프로그램과 페이지를 새로고침하세요. 두 언어판은 설치 위치와 ID가 같아 서로 교체됩니다.

**삭제** 시 Chrome에서 확장 프로그램을 제거하고 패키지의 `Uninstall.cmd`를 실행하세요.

## 사이트 설정

기본 목록은 Google Chat과 Gmail입니다. 두 사이트는 채팅 프레임을 포함하며 실시간 감지가 켜져 있습니다. **모든 웹사이트**를 선택하고 Chrome 권한을 허용하면 다른 HTTP·HTTPS 페이지의 본문도 검사합니다. **모든 웹사이트**를 끄면 목록에 있는 사이트만 적용됩니다.

**사이트 관리**에서 현재 사이트를 추가하거나 주소를 직접 입력하세요. 사이트는 프로토콜과 호스트 기준이며 하위 도메인은 별도입니다. 경로와 포트는 구분하지 않습니다. 목록에서 삭제하거나 권한을 다시 허용할 수 있습니다. 범위 변경 후 열린 탭을 새로고침하세요.

**전체 실시간 감지**는 적용 범위를 넓히지 않습니다. 켜면 적용 범위의 모든 사이트를 계속 검사하고, 끄면 목록에서 실시간을 체크한 사이트만 계속 검사합니다. 꺼도 새 페이지와 주소가 바뀐 화면을 검사합니다. 같은 주소에서 늦게 로드되거나 계속 추가되는 내용은 켜야 감지됩니다. 일반 사이트의 하위 프레임, 편집 영역, 기존 링크, 코드 블록과 Chrome 제한 페이지는 제외됩니다.

## 사용법과 제한

**경로 강조색**에서 초록, 파랑, 보라, 핫핑크, 회색 중 하나를 선택하세요. 글자색은 그대로 유지됩니다. **없음**을 선택하면 배경 없이 클릭할 수 있습니다. 팝업과 강조색은 브라우저의 밝은 모드와 다크 모드를 따릅니다.

팝업에서 **파일 바로 열기**를 켜면 확장자 제한 없이 Windows에 열기를 요청합니다. 기본 앱이 없으면 열리지 않을 수 있습니다. 일부 실행 파일과 스크립트는 열기 전에 확인창이 뜹니다. 다른 형식도 코드를 실행할 수 있으니 주의하세요. UNC 공유는 연결 전에 확인을 요청합니다. 신뢰하는 경로만 여세요. 긴 경로도 열기를 시도합니다. Windows나 연결 앱에 따라 열리지 않을 수 있으며 서식으로 나뉜 경로는 인식하지 못할 수 있습니다.

```text
C:\Projects\Shots
"C:\My Shots\preview.mov"
file:///C:/Projects/notes.pdf
\\server\share\shots
```

## 권한과 개인정보

**로컬 처리 · 개인정보 수집 없음** — 이 확장 프로그램과 도우미는 PC에서 경로를 처리하며 채팅 내용, 파일 경로, 사용 기록을 개발자에게 보내지 않습니다. 네트워크 공유와 연결 앱의 통신은 별개입니다.

허용한 페이지 본문을 검사합니다. storage에 사이트와 설정을 저장하고 activeTab으로 팝업을 열 때 현재 주소를 확인합니다. scripting으로 허용된 사이트에 스크립트를 등록하고 nativeMessaging으로 선택한 경로와 설정을 로컬 도우미에 전달합니다. 공유 서버에 Windows 인증 정보가 전달될 수 있습니다. 기본 사이트를 삭제하면 선택 모드에서 검사가 중단되지만 기본 Chrome 권한은 남습니다.

## 소스 구조와 빌드

Windows에서 .NET Framework 64비트 C# 컴파일러가 설치된 환경으로 소스 루트에서 실행하세요. 두 언어 ZIP은 dist에 생성됩니다.

```powershell
.\build.ps1
```

- `extension/` · Chrome MV3
- `Host.cs`, `host.json` · Native Messaging
- `en.json`, `installers/`, `docs/` · 번역, 설치 스크립트, 안내서
- `packages/v1.0.0/` · 저장소에만 포함된 완성본

## FAQ

**파일 대신 폴더가 열리나요?** 바로 열기 설정을 확인하세요. 기본값은 꺼짐입니다.

**도우미 연결에 실패하나요?** 전체 패키지를 다시 설치하고 확장 프로그램을 새로고침하세요.

[MIT License](LICENSE) · [Code signing policy & security](SECURITY.md) · [Privacy](PRIVACY.md) · [Contributing](CONTRIBUTING.md)

Google과 제휴하지 않은 독립 프로젝트입니다.

