# TraceRoots – Local Deployment

## Prerequisites
- **Python 3.9+** (backend)
- **Node.js 18+** (frontend)
- **npm** or **yarn**

---

## 1. Backend (FastAPI)

```powershell
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Backend runs at **http://localhost:8000**  
API docs at **http://localhost:8000/docs**

---

## 2. Frontend (Expo)

Open a **new terminal**:

```powershell
cd frontend
npm install
npx expo start --web
```

For mobile: `npx expo start` and scan the QR code with Expo Go.

---

## 3. Environment (optional)

Create `backend\.env` for optional features:

| Variable | Purpose |
|----------|---------|
| `OPENROUTER_API_KEY` | AI freshness analysis for batch images |
| `ELEVENLABS_API_KEY` | Voiceover for consumer story videos |

The app works locally without any `.env` – it uses SQLite by default.  
Blockchain packages (web3, py-solc-x) are excluded for easier local install.

---

## Quick Start (both at once)

**Option A – Run the start script:**
```powershell
.\start.ps1
```
Opens 2 PowerShell windows. Then open **http://localhost:8081** in your browser.

**Option B – Manual (2 terminals):**

*Terminal 1 – Backend:*
```powershell
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

*Terminal 2 – Frontend:*
```powershell
cd frontend
npm install
npx expo start --web
```

Open **http://localhost:8081** (or the URL Expo shows) in your browser.
