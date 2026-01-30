# Portfolio – Phase 1 Setup

## PowerShell commands

```powershell
# 1. Go to project
Set-Location "c:\Users\Compu City\Desktop\portfolio"

# 2. Install dependencies
npm install

# 3. Run dev server
npm run dev
```

Then open **http://localhost:5173/about** to view the About Me layout.

---

## If you need to create the project from scratch

```powershell
Set-Location "c:\Users\Compu City\Desktop"
npm create vite@latest portfolio -- --template react
Set-Location portfolio
npm install
npm install react-router-dom
```

Then replace the default Vite `src` and `index.html` with the provided structure and files.
