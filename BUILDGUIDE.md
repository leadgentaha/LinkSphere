# LinkSphere Build Guide

This guide covers how to build LinkSphere for production distribution across all platforms.

## Prerequisites

### Required Tools
- **Node.js** v20+ (LTS recommended) - [Download](https://nodejs.org/)
- **npm** v10+ (comes with Node.js)
- **Git** (optional, for version control) - [Download](https://git-scm.com/)

### For Tauri Desktop Builds (Windows/macOS/Linux)
- **Rust** - [Install via rustup](https://rustup.rs/)
- **Tauri CLI** - `cargo install tauri-cli`
- **Platform-specific dependencies:**
  - **Windows:** Microsoft Visual Studio Build Tools (C++ workload) - [Download](https://visualstudio.microsoft.com/visual-cpp-build-tools/)
  - **macOS:** Xcode Command Line Tools - `xcode-select --install`
  - **Linux:** `sudo apt install libwebkit2gtk-4.1-dev build-essential curl wget file libssl-dev libayatana-appindicator3-dev librsvg2-dev`

---

## Quick Start (Development)

```bash
# Navigate to project
cd LinkSphere/frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

---

## Building for Production

### Option 1: Web Build (Static Site)

This produces a static website that can be hosted on any web server or static hosting service (Netlify, Vercel, GitHub Pages, etc.).

```bash
cd LinkSphere/frontend

# Install dependencies (if not already done)
npm install

# Build for production
npm run build
```

**Output:** `frontend/dist/` folder containing:
- `index.html` - Entry point
- `assets/` - Bundled JS, CSS, and other assets

**To deploy:**
- Upload the entire `dist/` folder to any static hosting service
- Or serve locally with: `npx serve dist`

---

### Option 2: Tauri Desktop App (Windows .exe/.msi, macOS .dmg, Linux .deb/.AppImage)

This produces native desktop installers for distribution.

#### Step 1: Install Rust
```bash
# Windows/macOS/Linux
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

#### Step 2: Install Tauri CLI
```bash
cargo install tauri-cli
```

#### Step 3: Build the Desktop App
```bash
# From the LinkSphere root directory
cd LinkSphere

# Development mode (with hot reload)
cargo tauri dev

# Production build
cargo tauri build
```

#### Output Locations

| Platform | Installer Location | Format |
|----------|-------------------|--------|
| **Windows** | `src-tauri/target/release/bundle/nsis/` | `.exe` (NSIS installer) |
| **Windows** | `src-tauri/target/release/bundle/msi/` | `.msi` (Windows Installer) |
| **macOS** | `src-tauri/target/release/bundle/dmg/` | `.dmg` (Disk Image) |
| **Linux** | `src-tauri/target/release/bundle/deb/` | `.deb` (Debian/Ubuntu) |
| **Linux** | `src-tauri/target/release/bundle/appimage/` | `.AppImage` (Universal Linux) |

#### Customizing the Build

Edit `src-tauri/tauri.conf.json` to customize:
- App name, version, identifier
- Window size and behavior
- Bundle settings (icons, installer options)

---

### Option 3: Progressive Web App (PWA)

For a mobile-friendly web app that can be installed on phones/tablets.

#### Step 1: Build the web app
```bash
cd LinkSphere/frontend
npm run build
```

#### Step 2: Add PWA support (optional enhancement)
```bash
npm install vite-plugin-pwa --save-dev
```

Then update `vite.config.ts`:
```typescript
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'LinkSphere',
        short_name: 'LinkSphere',
        description: 'Personal Relationship Manager',
        theme_color: '#ffffff',
        icons: [
          { src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' }
        ]
      }
    })
  ],
});
```

#### Step 3: Deploy the `dist/` folder to any HTTPS-enabled static host

---

## Platform-Specific Build Notes

### Windows Build
```powershell
# Ensure you have Visual Studio Build Tools installed
# Then run:
cd LinkSphere
cargo tauri build

# The .exe installer will be in:
# src-tauri\target\release\bundle\nsis\LinkSphere_1.0.0_x64-setup.exe
```

**Sharing the .exe:**
- The NSIS `.exe` installer is a single file that can be shared anywhere
- Users run it to install LinkSphere on their Windows machine
- No additional dependencies needed

### macOS Build
```bash
cd LinkSphere
cargo tauri build

# The .dmg will be in:
# src-tauri/target/release/bundle/dmg/LinkSphere_1.0.0_x64.dmg
```

**Note:** For macOS distribution outside the App Store, you may need to:
1. Sign the app: `codesign --deep --force --verify --verbose --sign "Developer ID Application" src-tauri/target/release/LinkSphere`
2. Notarize with Apple: `xcrun notarytool submit LinkSphere.dmg --apple-id your@email.com --team-id YOUR_TEAM_ID --password @keychain:AC_PASSWORD`

### Linux Build
```bash
cd LinkSphere
cargo tauri build

# The .deb will be in:
# src-tauri/target/release/bundle/deb/link-sphere_1.0.0_amd64.deb

# The .AppImage will be in:
# src-tauri/target/release/bundle/appimage/link-sphere_1.0.0_amd64.AppImage
```

---

## Optimizing Build Size

The production build currently produces a JS bundle around 584KB. To reduce this:

### Code Splitting
Update `vite.config.ts`:
```typescript
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          flow: ['@xyflow/react'],
          motion: ['framer-motion'],
          icons: ['lucide-react'],
        },
      },
    },
  },
})
```

### Tree Shaking
Import only needed icons from lucide-react:
```typescript
// Instead of:
import { Search, User, Settings } from 'lucide-react';

// This is already tree-shaken by Vite/Rolldown
```

---

## Troubleshooting

### Build fails with "Module not found"
```bash
# Clear npm cache and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Tauri build fails on Windows
- Ensure Visual Studio Build Tools are installed with "Desktop development with C++" workload
- Run the build from **Developer Command Prompt for VS**

### Tauri build fails on Linux
```bash
# Install missing dependencies
sudo apt update
sudo apt install libwebkit2gtk-4.1-dev build-essential curl wget file libssl-dev libayatana-appindicator3-dev librsvg2-dev
```

### App window is blank
- Check the browser console for errors
- Ensure all API calls are handled (the app works offline, but console errors may appear)
- Try clearing localStorage: `localStorage.clear()` in dev tools

---

## Versioning

Update version numbers in these files before building a release:
1. `frontend/package.json` - `"version": "1.0.0"`
2. `src-tauri/tauri.conf.json` - `"version": "1.0.0"`

---

## Distribution Checklist

Before sharing your build:

- [ ] Test the app thoroughly
- [ ] Update version numbers
- [ ] Build for your target platform(s)
- [ ] Test the installer on a clean machine
- [ ] (Optional) Code sign for macOS/Windows
- [ ] Share the installer file(s)

---

## Quick Commands Reference

```bash
# Development
cd frontend && npm run dev

# Web production build
cd frontend && npm run build

# Tauri desktop development
cargo tauri dev

# Tauri desktop production build
cargo tauri build

# Preview production build locally
cd frontend && npx serve dist
```
