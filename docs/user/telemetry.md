# Privacy in this personal build

This fork disables product usage analytics and T3 Connect relay tracing in its runtime implementation. Environment variables, old settings, and administrator policies cannot enable them. The production analytics service does not initialize an installation identifier, queue events, or create an HTTP exporter.

T3 Connect cloud sign-in, managed tunnels, cloud notifications, and agent feedback uploads are unavailable. Desktop and server automatic updates are also disabled; install new builds from this fork manually. Local files, Git operations, provider sign-in, and direct LAN/private-network/SSH connections remain available.

The desktop application requires macOS on Apple Silicon (arm64). The headless server can still run on a remote host.

## Diagnostics and provider traffic

Local logs, local traces, and process/resource diagnostics remain available for troubleshooting. These are separate from product usage analytics. An explicitly configured custom OpenTelemetry receiver is a separate diagnostic export; do not configure one if you want those diagnostics to stay local.

The selected coding agents still communicate with their own model providers. Their authentication, telemetry, and privacy settings are controlled by those agents. This fork does not make cloud models work offline or act as an operating-system firewall.
