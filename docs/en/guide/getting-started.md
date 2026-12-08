# Getting started

## 1. Download and extract

Choose a package from the [download page](/en/download.html). The self-contained package requires no extra runtime and is the best choice for most users.

Extract the entire archive and keep the `bin/`, `mode/`, `logging/`, `data/` and `licenses/` directories.

## 2. Launch Netch

Run `Netch.App.exe` as administrator.

On first launch, Windows may ask for administrator permission or prompt you to install a network component. Process mode depends on the NetFilter driver and the Windows BFE service. TUN mode creates a virtual network adapter.

## 3. Import nodes

Open the **Nodes** page and import a subscription, a share link from the clipboard, or add a node manually.

Clash YAML, common proxy URIs and QR codes are supported. The node list refreshes after a subscription update.

## 4. Create a scene

Create a scene on the **Scenes** page:

1. Select a node.
2. Select a mode.
3. Select the processes or routes to accelerate.
4. Save and start.

Scenes can be pinned to the tray, assigned a global shortcut, or started automatically when Netch opens.

## Directory layout

| Directory | Contents |
| --- | --- |
| `bin/` | Proxy cores, drivers and helper programs |
| `mode/` | Bundled rules and mode configuration |
| `logging/` | Runtime logs |
| `data/` | User settings, subscriptions and scenes |
| `licenses/` | Licenses and component notices |

## Updates

In-app updates preserve `data/`, `logging/` and `mode/`. For a manual update, extract the new package to a new folder, then copy `mode/` and `data/` from the old installation.

When updating from `2.0.0` in the app, install `2.1.1` first.
