# Electron + Python (FastAPI) Demo

This project demonstrates how to integrate a **Python backend (FastAPI)** with an **Electron.js frontend**.
The backend is packaged into a standalone executable using **PyInstaller**, then bundled with Electron.
The frontend spawns the backend at runtime and communicates with it via **HTTP requests** (`localhost:5000`).

---

## Features

* Python **FastAPI backend** returning a simple API response.
* Backend packaged as a **standalone executable** (no need for user to install Python).
* Electron frontend spawns backend automatically.
* Simple button in frontend calls backend API and displays result.

---

## Prerequisites

* Python 3.9+
* Node.js (LTS recommended)
* npm (comes with Node.js)

---

## Setup Instructions

### 1. Create backend

Write your backend API in `backend.py` using FastAPI or Flask (or whatever you prefer).

---

### 2. Test backend locally

```bash
python backend.py
# or
python3 backend.py
```

Visit [http://127.0.0.1:5000/name](http://127.0.0.1:5000/name) → should return your name.

---

### 3. Package backend with PyInstaller

Install PyInstaller:

```bash
pip install pyinstaller
```

Build an executable:

```bash
pyinstaller --onefile backend.py
```

The binary will appear in `dist/backend` (Linux/macOS) or `dist/backend.exe` (Windows).
Copy it into your Electron project under `backend/`. Note that you do not need a requirements.txt,
the necessary dependancies will be automatically included.

---

### 4. Create Electron frontend

Make a new directory:

```bash
mkdir electron-python-demo
cd electron-python-demo
npm init -y
npm install electron --save-dev
```

---

### 5. Create `index.html`, `main.js`, and `css.styles` files

---

### 6. Update `package.json`

Add a start script:

```json
"scripts": {
  "start": "electron ."
}
```

---

### 7. Run the app

```bash
npm start
```

Click **Get My Name** → your backend API response will be displayed.

---

## Packaging the Electron App

Install `electron-builder`:

```bash
npm install electron-builder --save-dev
```

Add to `package.json`:

```json
"build": {
  "files": [
    "main.js",
    "index.html",
    "backend/**"
  ]
}
```

Build:

```bash
npx electron-builder
```

This produces:

* `.exe` for Windows
* `.dmg` for macOS
* `.AppImage` / `.deb` for Linux

---

## Notes

* Make sure to copy the correct backend binary into the `backend/` folder before packaging.
* On macOS/Linux, mark the binary executable:

  ```bash
  chmod +x backend/backend
  ```
* Use a unique/dynamic port if you’re running multiple Electron + Python apps.
