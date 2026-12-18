# Security and code signing

v1 distributes the rebuilt binaries with a self-signed GoogleChatPathOpener Local Test certificate. Publisher trust is unverified. No private key is included. Builds from source are unsigned. Compare SHA-256 values with the release before installing. Checksums alone cannot authenticate a publisher.

The original project notes report a quarantine of a standalone installer during testing. The cause remains unknown. Stop if security software flags a file. Keep protections enabled.

Report vulnerabilities privately to the maintainer via the contact on their GitHub profile if available. Otherwise open an issue requesting a private channel without exploit details, personal paths or server names.

The release asset GitHub-Source.zip.p7s is a detached CMS signature of GitHub-Source.zip using the same Local Test certificate. Direct opening allows all file types, including programs. A confirmation prompt covers common executable extensions only. Treat every link as potentially executable.
