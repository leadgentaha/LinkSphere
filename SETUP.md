# LinkSphere Development Setup Guide

This guide will help you set up a complete development environment for LinkSphere, whether you want to work on the web app, Android app, or desktop app.

## Table of Contents

- [Quick Start (Web Only)](#quick-start-web-only)
- [Full Development Environment](#full-development-environment)
  - [Prerequisites](#prerequisites)
  - [Installation Steps](#installation-steps)
- [Android Development](#android-development)
- [Desktop Development (Tauri)](#desktop-development-tauri)
- [Backend Development (Laravel)](#backend-development-laravel)
- [Project Scripts](#project-scripts)
- [Troubleshooting](#troubleshooting)

---

## Quick Start (Web Only)

If you just want to run the web app locally:

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/LinkSphere.git
cd LinkSphere

# 2. Install dependencies
cd frontend
npm install

# 3. Start dev server
npm run dev
```

Open **http://localhost:5173** in your browser. That's it — no database, no backend, no accounts needed.

---

## Full Development Environment

### Prerequisites

| Tool | Version | Purpose | Installation |
|------|---------|---------|-------------|
| **Node.js** | v20+ (LTS) | JavaScript runtime | [nodejs.org](https://nodejs.org/) |
| **npm** | v10+ | Package manager | Comes with Node.js |
| **Git** | Latest | Version control | [git-scm.com](https://git-scm.com/) |
| **VS Code** | Latest | Recommended IDE | [code.visualstudio.com](https://code.visualstudio.com/) |

#### Optional (for Android builds)
| Tool | Version | Purpose | Installation |
|------|---------|---------|-------------|
| **Android Studio** | Latest | Android SDK & emulator | [developer.android.com/studio](https://developer.android.com/studio) |
| **Java JDK** | 17+ | Android compilation | Comes with Android Studio |
| **Gradle** | 8.x | Android build system | Comes with Android project |

#### Optional (for Desktop builds)
| Tool | Version | Purpose | Installation |
|------|---------|---------|-------------|
| **Rust** | Latest | Tauri backend | [rustup.rs](https://rustup.rs/) |
| **Tauri CLI** | Latest | Tauri build tool | `cargo install tauri-cli` |

#### Optional (for Laravel backend)
| Tool | Version | Purpose | Installation |
|------|---------|---------|-------------|
| **PHP** | 8.2+ | Laravel runtime | [php.net](https://www.php.net/) |
| **Composer** | Latest | PHP package manager | [getcomposer.org](https://getcomposer.org/) |

### Installation Steps

#### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/LinkSphere.git
cd LinkSphere
```

#### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

#### 3. Set Up VS Code (Recommended)

The project includes VS Code settings and recommended extensions. When you open the project in VS Code, you'll be prompted to install recommended extensions:

- **Tailwind CSS IntelliSense** — For TailwindCSS class autocompletion
- **ESLint** — For code linting
- **Prettier** — For code formatting

These are defined in `.vscode/extensions.json`.

#### 4. Start Development

```bash
# From the frontend directory
npm run dev
```

The dev server starts at **http://localhost:5173** with hot module replacement (HMR).

---

## Android Development

### Prerequisites
- Android Studio (with Android SDK)
- Java JDK 17+
- An Android device or emulator

### Setup

#### 1. Install Android SDK

Open Android Studio and go to **SDK Manager** → Install:
- Android SDK Platform 34 (or latest)
- Android SDK Build-Tools

Set the `ANDROID_HOME` environment variable:
```bash
# Windows
setx ANDROID_HOME "C:\Users\YourUser\AppData\Local\Android\Sdk"

# macOS/Linux
export ANDROID_HOME=~/Android/Sdk
```

#### 2. Sync Capacitor

After making changes to the web app, sync to Android:

```bash
cd frontend
npx cap sync android
```

#### 3. Open in Android Studio

```bash
npx cap open android
```

#### 4. Build APK

```bash
# From the android directory
cd frontend/android
./gradlew assembleDebug

# APK location:
# frontend/android/app/build/outputs/apk/debug/app-debug.apk
```

#### 5. Run on Device

```bash
# With a device connected via USB
npx cap run android
```

### Live Reload on Android

For faster development, you can enable live reload:

```bash
npx cap run android --livereload --host=YOUR_IP_ADDRESS
```

This will reload the app on your device whenever you make changes to the web code.

---

## Desktop Development (Tauri)

### Prerequisites
- Rust (install via [rustup](https://rustup.rs/))
- Platform-specific dependencies:

**Windows:**
- Microsoft Visual Studio Build Tools with "Desktop development with C++" workload
- WebView2 (comes pre-installed on Windows 10+)

**macOS:**
```bash
xcode-select --install
```

**Linux:**
```bash
sudo apt install libwebkit2gtk-4.1-dev build-essential curl wget file libssl-dev libayatana-appindicator3-dev librsvg2-dev
```

### Setup

#### 1. Install Tauri CLI

```bash
cargo install tauri-cli
```

#### 2. Run in Development Mode

```bash
# From the project root (LinkSphere/)
cargo tauri dev
```

This opens a native window with hot reload.

#### 3. Build for Production

```bash
cargo tauri build
```

Output locations:
| Platform | Location |
|----------|----------|
| **Windows** | `src-tauri/target/release/bundle/nsis/LinkSphere_1.0.0_x64-setup.exe` |
| **macOS** | `src-tauri/target/release/bundle/dmg/LinkSphere_1.0.0_x64.dmg` |
| **Linux** | `src-tauri/target/release/bundle/deb/link-sphere_1.0.0_amd64.deb` |

---

## Backend Development (Laravel)

The Laravel backend is optional and provides a REST API for syncing data. The app works fully offline without it.

### Setup

```bash
cd backend

# Install PHP dependencies
composer install

# Copy environment file
cp .env.example .env

# Generate app key
php artisan key:generate

# Run migrations
php artisan migrate

# Start development server
php artisan serve
```

The API will be available at **http://localhost:8000**.

---

## Project Scripts

All scripts are run from the `frontend/` directory unless noted otherwise.

| Script | Command | Description |
|--------|---------|-------------|
| **Dev Server** | `npm run dev` | Start Vite dev server with HMR |
| **Build Web** | `npm run build` | Production build for web |
| **Preview Build** | `npm run preview` | Preview production build locally |
| **Lint** | `npm run lint` | Run ESLint |
| **Type Check** | `npx tsc --noEmit` | TypeScript type checking |
| **Sync Android** | `npx cap sync android` | Sync web build to Android |
| **Open Android** | `npx cap open android` | Open Android project in Android Studio |
| **Run Android** | `npx cap run android` | Run on connected Android device |
| **Tauri Dev** | `cargo tauri dev` | Run Tauri desktop app in dev mode |
| **Tauri Build** | `cargo tauri build` | Build Tauri desktop app for production |

---

## Troubleshooting

### `npm install` fails

```bash
# Clear npm cache and retry
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### TypeScript errors after pulling changes

```bash
# Delete TypeScript build cache
rm -rf frontend/node_modules/.cache
npm run build
```

### Android build fails

1. Ensure `local.properties` exists in `frontend/android/` with the correct SDK path:
   ```
   sdk.dir=C:\\Users\\YourUser\\AppData\\Local\\Android\\Sdk
   ```
2. Run `npx cap sync android` to ensure the Android project is up to date
3. Open in Android Studio and let it sync Gradle

### Tauri build fails on Windows

- Run the build from **Developer Command Prompt for VS**
- Ensure WebView2 is installed (comes with Windows 10+)

### "Module not found" errors

```bash
cd frontend
rm -rf node_modules
npm install
```

### App shows blank screen

- Open browser dev tools (F12) and check the console for errors
- Clear localStorage: `localStorage.clear()` in dev tools
- Ensure you're running the correct Node.js version (v20+)

---

## Need Help?

- Open an [issue](https://github.com/yourusername/LinkSphere/issues)
- Check the [Build Guide](BUILDGUIDE.md) for production build details
