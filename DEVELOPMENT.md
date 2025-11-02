# 🚀 Lateinlernapp - Entwicklungsanleitung

## Schnellstart (Development)

### 1. Repository klonen und Dependencies installieren
```bash
git clone https://github.com/JonasGrafKWR/Lateinlernapp.git
cd Lateinlernapp
npm run install:all  # Installiert Frontend + Backend Dependencies
```

### 2. Backend konfigurieren
```bash
cd backend
cp local.settings.example.json local.settings.json
# Bearbeite local.settings.json mit deinen Azure-Zugangsdaten
```

### 3. Entwicklung starten
```bash
# Option 1: Beide Services gleichzeitig (empfohlen)
npm run dev

# Option 2: Services einzeln starten
npm run start:frontend  # Port 3000
npm run start:backend   # Port 7071
```

## 📡 API Endpoints

### Authentication
- `POST /api/register` - Benutzerregistrierung
- `POST /api/login` - Benutzeranmeldung
- `GET /api/profile` - Benutzerprofil abrufen (auth erforderlich)

### Learning
- `GET /api/next-task` - Nächste Lernaufgabe abrufen (auth erforderlich)

## 🔧 Entwicklungsumgebung

### Frontend (Port 3000)
- **Framework**: React 18 + TypeScript + Vite
- **UI Library**: Fluent UI v9 + Tailwind CSS
- **State Management**: React Context (Auth)
- **Routing**: React Router v6
- **HTTP Client**: Axios

### Backend (Port 7071)
- **Runtime**: Azure Functions v4 + Node.js 18+
- **Language**: TypeScript
- **Database**: Azure Cosmos DB
- **Authentication**: JWT (jsonwebtoken + bcryptjs)

## 🏗️ Projektstruktur

```
Lateinlernapp/
├── frontend/                    # React Frontend
│   ├── src/
│   │   ├── components/         # UI Komponenten
│   │   │   ├── AppHeader.tsx   # Top Header mit Gradient
│   │   │   ├── AppSidebar.tsx  # Sidebar Navigation (280px)
│   │   │   └── AppLayout.tsx   # Main Layout Wrapper
│   │   ├── pages/              # Seiten-Komponenten
│   │   │   ├── LoginPage.tsx   # Anmeldung
│   │   │   ├── RegisterPage.tsx # Registrierung
│   │   │   └── Dashboard.tsx   # Haupt-Dashboard
│   │   ├── contexts/           # React Contexts
│   │   │   └── AuthContext.tsx # Authentication State
│   │   ├── types/              # TypeScript Types
│   │   └── App.tsx             # Main App Component
│   ├── package.json
│   └── vite.config.ts          # Vite Configuration
│
├── backend/                     # Azure Functions Backend
│   ├── src/
│   │   ├── functions/          # API Endpoints
│   │   │   ├── login/          # POST /api/login
│   │   │   ├── register/       # POST /api/register
│   │   │   ├── profile/        # GET /api/profile
│   │   │   └── next-task/      # GET /api/next-task
│   │   ├── types/              # Shared Data Models
│   │   │   └── index.ts        # User, Vocab, Grammar Types
│   │   └── utils/              # Helper Functions
│   │       ├── auth.ts         # JWT + Password Utils
│   │       └── cosmos.ts       # Cosmos DB Utils
│   ├── host.json              # Azure Functions Configuration
│   ├── local.settings.json    # Local Environment Variables
│   └── package.json
│
├── package.json               # Root Workspace Configuration
└── README.md                 # Diese Datei
```

## 🔐 Umgebungsvariablen (Backend)

Kopiere `backend/local.settings.example.json` zu `backend/local.settings.json` und konfiguriere:

```json
{
  "Values": {
    "COSMOS_CONNECTION_STRING": "Deine Cosmos DB Connection String",
    "JWT_SECRET": "Sicherer JWT Secret (min. 32 Zeichen)",
    "AZURE_OPENAI_ENDPOINT": "https://dein-openai.openai.azure.com/",
    "AZURE_OPENAI_KEY": "Dein Azure OpenAI API Key"
  }
}
```

## 🎯 Entwicklungsworkflow

### Frontend entwickeln
```bash
cd frontend
npm run dev        # Hot Reload auf Port 3000
npm run build      # Production Build
npm run preview    # Preview Build
```

### Backend entwickeln
```bash
cd backend
npm run watch      # TypeScript Watch Mode
npm run build      # Kompiliere TypeScript
npm start          # Starte Azure Functions
```

### Beide gleichzeitig
```bash
npm run dev        # Startet Frontend + Backend gleichzeitig
```

## 📊 Datenbank Schema (Cosmos DB)

### Container: `users`
```typescript
interface User {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  class: string;                // z.B. "9a", "10b"
  goalLevel: string;            // "befriedigend", "gut", "sehr gut"
  xp: number;
  level: number;
  streak: number;
  createdAt: Date;
  lastLoginAt: Date;
}
```

### Container: `userProgress` (geplant)
```typescript
interface UserProgress {
  userId: string;
  itemId: string;
  strength: number;            // 0.0 - 1.0 (Spaced Repetition)
  nextReview: Date;
  isWeak: boolean;
}
```

## 🧪 Testing

### Frontend testen
```bash
cd frontend
# Tests kommen später - derzeit Setup fokussiert
```

### Backend testen
```bash
cd backend
# API mit Tools wie Postman oder curl testen:
curl -X POST http://localhost:7071/api/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"123456","name":"Test","class":"9a","goalLevel":"gut"}'
```

## 🔄 Git Workflow

```bash
git add .
git commit -m "feat: neue Funktion hinzugefügt"
git push origin main
```

## 🚀 Deployment (später)

### Frontend → Azure Static Web Apps
### Backend → Azure Functions
### Database → Azure Cosmos DB

## 💡 Nächste Development Steps

1. **Lerninhalt-API**: Vokabeln und Grammatik aus Cosmos DB laden
2. **Spaced Repetition**: Algorithmus für intelligente Wiederholungen
3. **Azure OpenAI Integration**: Semantische Antwortbewertung
4. **Statistiken**: Recharts für Fortschrittsvisualisierung
5. **Content Management**: Azure Blob Storage für Lektionen

## 🐛 Troubleshooting

### "Cannot find module" Fehler
```bash
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Kompilierung fehlschlägt
```bash
cd backend
npm run build  # Zeigt detaillierte Fehler
```

### Azure Functions starten nicht
- Prüfe `local.settings.json`
- Installiere Azure Functions Core Tools
- Prüfe Node.js Version (18+ erforderlich)

---

**Happy Coding! 🎓**