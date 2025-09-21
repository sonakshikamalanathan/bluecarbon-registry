# 🌿 BlueCarbon Registry (SIH 2025)

A blockchain + IPFS based system for transparent, auditable **blue carbon credit verification**.  
Built for **Smart India Hackathon 2025**.

---

## 🚀 Features
- 📤 Upload project evidence (photos, reports, CSVs, metadata)  
- 🔒 Store files immutably on **IPFS** (mock mode in demo)  
- ✅ Verifier approval workflow  
- 🪙 Simulated blockchain minting of carbon credits (tokenId + txHash output)  
- 📂 Sample project package included (`sample_data/`)  

---

## 📂 Repository Structure
```
bluecarbon-registry/
├── backend/      # Express.js backend (IPFS + blockchain integration)
├── frontend/     # React + Vite frontend
├── sample_data/  # Example project evidence package
├── run-dev.ps1   # Windows script to start backend + frontend
```

---

## 🛠️ Installation & Setup

### 1. Clone repo
```bash
git clone https://github.com/<your-username>/bluecarbon-registry.git
cd bluecarbon-registry
```

### 2. Install dependencies
```bash
cd backend && npm install
cd ../frontend && npm install
```

### 3. Run servers (Windows PowerShell)
```bash
.
un-dev.ps1
```

- Backend → http://localhost:4000  
- Frontend → http://localhost:5173  

---

## 📦 Sample Project Data
Located in [`sample_data/`](./sample_data/):

- `metadata.json` → project details (ID, coordinates, uploader)  
- `soil_report.pdf` → lab-style report  
- `soil_lab_results.csv` → raw soil carbon data  
- `site_photo.jpg` → field photo  
- `satellite_snapshot.jpg` → satellite imagery  
- `README_sample_package.md` → explains package contents  

---

## 🎥 Demo Flow
1. Enter project name  
2. Upload evidence (metadata, photo, PDF, CSV, satellite image)  
3. Click **Upload to IPFS** → get CID  
4. Click **Simulate Approve & Mint** → get blockchain response  

---

## 🔮 Future Work
- Integrate with **Infura IPFS** for real CIDs  
- Deploy smart contract on **Polygon** or **Sepolia testnet**  
- Add verifier login and digital signature support  
- Build dashboard for project browsing and token tracking  

---

## 👥 Team
Smart India Hackathon 2025 — [Techtonic]  
