<div align="center">
  <img src="frontend/public/logo.png" alt="LinkSphere Logo" width="120" height="120" style="border-radius: 20px;" />
  <h1>LinkSphere</h1>
  <p><strong>Your Personal Relationship Manager</strong></p>
  <p>Offline-first, cross-platform PRM app to manage your personal and professional network.</p>

  <p>
    <a href="#features">Features</a> •
    <a href="#screenshots">Screenshots</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#building">Building</a> •
    <a href="#contributing">Contributing</a> •
    <a href="#license">License</a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite" alt="Vite 8" />
    <img src="https://img.shields.io/badge/TailwindCSS-4-06B6D4?logo=tailwindcss" alt="TailwindCSS 4" />
    <img src="https://img.shields.io/badge/Tauri-2-FFC131?logo=tauri" alt="Tauri 2" />
    <img src="https://img.shields.io/badge/Capacitor-6-119EFF?logo=capacitor" alt="Capacitor 6" />
    <img src="https://img.shields.io/badge/license-MIT-green" alt="MIT License" />
  </p>
</div>

---

## Features

- **Interactive Relationship Graph** — Visualize your network with an interactive, draggable graph powered by React Flow. See connections, relationship types, and strength at a glance.
- **Smart Search** — Quickly find people by name, nickname, tags, categories, phone, email, or social handles.
- **Birthday Tracking** — Never miss a birthday with upcoming birthday notifications (supports local notifications via Capacitor).
- **Favorites** — Star your most important connections for quick access.
- **Categories & Tags** — Organize people into custom categories (Family, Friends, Business, etc.) and add tags.
- **Custom Fields** — Add any custom information to profiles.
- **Notes** — Keep notes on each person with timestamps.
- **Social Links** — Store all social media handles (Facebook, Instagram, LinkedIn, X/Twitter, TikTok, Snapchat, Telegram, Discord, GitHub, WhatsApp) in one place.
- **Security PIN** — Protect your network with a 4-digit PIN lock.
- **Dark Mode** — Built-in light/dark/system theme support.
- **Data Export/Import** — Full JSON backup and restore.
- **Offline-First** — All data stored locally on your device. No account or internet required.
- **Cross-Platform** — Web app, Android (via Capacitor), Desktop (via Tauri for Windows/macOS/Linux).

## Screenshots

> <img width="1217" height="938" alt="Screenshot 2026-07-19 000937" src="https://github.com/user-attachments/assets/46208e6b-ec35-4b44-abf8-bff6170f5524" />

## Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| **React 19** | UI framework |
| **TypeScript** | Type safety |
| **Vite 8** | Build tooling & dev server |
| **TailwindCSS v4** | Styling |
| **React Flow** (@xyflow/react) | Interactive relationship graph |
| **Framer Motion** | Animations & transitions |
| **Zustand** | State management (with persist middleware) |
| **React Router v7** | Navigation & routing |
| **Lucide React** | Icons |

### Mobile (Android)
| Technology | Purpose |
|------------|---------|
| **Capacitor 6** | Native mobile runtime |
| **Android SDK** | Native Android build |

### Desktop
| Technology | Purpose |
|------------|---------|
| **Tauri 2** | Native desktop application |
| **Rust** | Tauri backend |

### Backend (Optional)
| Technology | Purpose |
|------------|---------|
| **Laravel** | PHP REST API |
| **SQLite** | Database |

## Getting Started

### Prerequisites
- **Node.js** v20+ (LTS recommended) — [Download](https://nodejs.org/)
- **npm** v10+ (comes with Node.js)
- **Git** — [Download](https://git-scm.com/)

### Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/LinkSphere.git
cd LinkSphere

# Install frontend dependencies
cd frontend
npm install

# Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**

## Building

See the full [Build Guide](BUILDGUIDE.md) for detailed instructions on building for all platforms.

### Quick Build Commands

```bash
# Web production build
cd frontend && npm run build

# Android APK (requires Android SDK)
cd frontend && npx cap sync android
cd android && ./gradlew assembleDebug

# Tauri Desktop App (requires Rust)
cargo tauri build
```

## Project Structure

```
LinkSphere/
├── frontend/                    # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── graph/           # Graph engine (React Flow nodes)
│   │   │   ├── layout/          # Layout (TopBar, Sidebar)
│   │   │   └── ui/              # Reusable UI components
│   │   ├── pages/               # Route pages
│   │   ├── stores/              # Zustand state stores
│   │   ├── hooks/               # Custom React hooks
│   │   ├── types/               # TypeScript type definitions
│   │   ├── utils/               # Utility functions
│   │   └── services/            # API services
│   ├── android/                 # Capacitor Android project
│   ├── public/                  # Static assets
│   └── package.json
├── backend/                     # Laravel backend (optional)
│   ├── app/
│   │   ├── Http/Controllers/
│   │   └── Models/
│   └── routes/
├── src-tauri/                   # Tauri desktop configuration
├── .gitignore
├── BUILDGUIDE.md
└── README.md
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Setup

See [SETUP.md](SETUP.md) for a complete development environment setup guide.

## Privacy

LinkSphere is designed with privacy in mind:
- **All data stays on your device** — No cloud sync, no accounts, no tracking
- **Optional PIN lock** — Protect your data with a local 4-digit PIN
- **No internet required** — Works fully offline
- **Open source** — You can verify exactly what the app does

## License

Distributed under the **MIT License**. See [LICENSE](LICENSE) for more information.

---

<div align="center">
  <p>Made with ❤️ by <a href="https://github.com/tahafaisal">Taha Faisal</a></p>
  <p>
    <a href="https://github.com/yourusername/LinkSphere/issues">Report Bug</a> •
    <a href="https://github.com/yourusername/LinkSphere/issues">Request Feature</a>
  </p>
</div>
