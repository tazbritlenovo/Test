# SekeSoft POS (Starter)

Web app POS i thjeshtuar, i ngjashëm me EricSoft/SoftExpress.

## Stack
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, PDFKit
- Frontend: React (Vite), TailwindCSS, Axios

## Funksionalitete (starter)
- Login me PIN (JWT), role: admin, waiter, kitchen
- Produkte & Kategori CRUD
- Tavolina & Porosi bazike
- Faturë PDF (jo fiskalizim) me PDFKit
- UI: Login me tastierë numerike, Harta e tavolinave, Porosi, Raporte bazike

## Si ta nisësh shpejt
### 1) Backend
```bash
cd backend
cp .env.example .env   # përditëso vlerat
npm install
npm run dev            # development
# ose
npm start              # production
```
> Kërkon MongoDB të jetë aktiv (lokalisht ose në cloud).

### 2) Frontend
```bash
cd frontend
npm install
npm run dev            # hap http://localhost:5173
```

### 3) Login fillestar
- Pasi nis backend-in, përdor komandën e seed:
```bash
cd backend
npm run seed
```
Kjo krijon:
- admin PIN: `1111`
- waiter PIN: `2222`

### 4) Ndrysho URL-të
- Në **frontend/src/services/api.js** vendos `API_BASE` sipas serverit tënd.
- Në **backend/.env** vendos `MONGO_URI` dhe `JWT_SECRET`.

### 5) Build & Deploy (skicë)
- Frontend: `npm run build` (gjeneron `dist/`), shërbeje me NGINX.
- Backend: përdor `pm2` ose `systemd`. Shiko `backend/README.md` për NGINX sample.

## Struktura
```
sekesoft-pos/
  backend/
  frontend/
```

**Kjo është një bazë funksionale** për t'u zgjeruar. Për fiskalizim dhe veçori të avancuara do të shtojmë module të dedikuara.
