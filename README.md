# 🏛️ Lateinlernapp

Eine moderne, intelligente Lateinlern-App mit Fluent UI Design, spaced repetition Algorithmus und KI-unterstützter Bewertung (Azure OpenAI GPT-4o-mini).

## 🎯 Features

### Frontend (React + TypeScript + Fluent UI v9)
- **Modernes Design**: Fluent UI v9 mit Microsoft Design Language
- **Responsive Layout**: Sidebar-Navigation (280px) + Header + Content Area  
- **Benutzer-Authentifizierung**: JWT-basierte Anmeldung/Registrierung
- **Dashboard**: XP-System, Streaks, Fortschrittsanzeige, schwache Bereiche
- **Gamification**: Level-System, Badges, tägliche Ziele

### Backend (Azure Functions + TypeScript + Cosmos DB)
- **Serverless API**: Azure Functions mit TypeScript
- **Datenbank**: Azure Cosmos DB für Benutzer, Vokabeln, Fortschritt
- **KI-Integration**: Azure OpenAI GPT-4o-mini für semantische Antwortbewertung
- **Spaced Repetition**: Intelligenter Wiederholungsalgorithmus
- **JWT Authentication**: Sichere Token-basierte Authentifizierung

## 🏗️ Projektstruktur

```
Lateinlernapp/
├── frontend/                 # React + Vite + TypeScript + Fluent UI
│   ├── src/
│   │   ├── components/      # Layout-Komponenten (Header, Sidebar)
│   │   ├── pages/          # Dashboard, Login, Register
│   │   ├── contexts/       # AuthContext für Benutzerverwaltung
│   │   ├── types/          # TypeScript Interfaces
│   │   └── utils/          # Helper-Funktionen
│   ├── package.json
│   └── vite.config.ts
│
├── backend/                  # Azure Functions + TypeScript
│   ├── src/
│   │   ├── functions/      # API Endpoints (login, register, etc.)
│   │   ├── types/          # Shared Data Models
│   │   └── utils/          # Auth, Cosmos DB, Validierung
│   ├── host.json
│   ├── local.settings.json
│   └── package.json
│
└── README.md
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js 18+
- Azure Functions Core Tools
- Azure Cosmos DB (oder lokaler Emulator)
- Azure OpenAI Service (optional für KI-Features)

### Frontend Setup
```bash
cd frontend
npm install
npm run dev          # Startet Vite dev server auf Port 3000
```

### Backend Setup
```bash
cd backend
npm install

# Konfiguriere local.settings.json mit deinen Azure-Zugangsdaten
# - COSMOS_CONNECTION_STRING
# - AZURE_OPENAI_ENDPOINT  
# - AZURE_OPENAI_KEY

npm run build       # TypeScript kompilieren
npm start          # Azure Functions auf Port 7071
```

## 🎨 UI/UX Design

### Layout
- **Sidebar**: 280px feste Breite, vertikale Navigation mit Icons
- **Header**: Gradient Background, Benutzer-Avatar, Level-Anzeige  
- **Content**: Scrollbarer Hauptbereich mit Cards und Fluent UI Komponenten

### Farbschema
- **Primary**: Fluent Blue (#0078D4)
- **Secondary**: Light Blue (#5B9BD5)  
- **Neutral**: Light Gray Backgrounds (#F3F2F1)
- **Accent**: Purple (#8764B8) für Highlights

### Navigation
- Lernen (Dashboard)
- Stehgreif (Quick Tests)
- Schulaufgaben (Exam Prep)
- Statistiken (Progress Charts)
- Erfolge (Gamification)
- Profil (Settings)

## 🧠 Lern-Features

### Adaptive Learning
- **Spaced Repetition**: Intelligente Wiederholungsintervalle basierend auf Leistung
- **Schwächen-Identifikation**: Automatische Erkennung schwacher Bereiche
- **Personalisierte Pläne**: KI-generierte tägliche Lernpläne

### Test-Modi
- **Täglicher Plan**: 20-minütige Sessions mit gemischten Übungen
- **Stehgreif**: Schnelle Wiederholungen schwacher Bereiche  
- **Schulaufgaben**: Umfassende Prüfungsvorbereitung

### KI-Integration
- **Semantische Bewertung**: GPT-4o-mini bewertet Antworten intelligent
- **Feedback-Generation**: Personalisierte Verbesserungsvorschläge
- **Adaptive Schwierigkeit**: Automatische Anpassung der Aufgabenschwierigkeit

## 🔧 Technologie-Stack

### Frontend
- **React 18** + **TypeScript**: Modern component-based UI
- **Vite**: Schneller Build-Tool und Dev-Server
- **Fluent UI v9**: Microsoft Design System
- **Tailwind CSS**: Utility-first CSS für Layout-Anpassungen
- **React Router**: Client-side Routing
- **Recharts**: Interaktive Charts für Statistiken
- **Axios**: HTTP Client für API-Calls

### Backend  
- **Azure Functions v4**: Serverlose API mit TypeScript
- **Azure Cosmos DB**: NoSQL-Datenbank mit optimalen Partitionierungsstrategien
- **Azure OpenAI**: GPT-4o-mini für intelligente Bewertung
- **JWT**: Token-basierte Authentifizierung
- **bcryptjs**: Sichere Passwort-Hashes

## 📊 Datenmodell

### Benutzer
```typescript
interface User {
  id: string;
  email: string; 
  name: string;
  class: string;              // z.B. "9a", "10b"
  goalLevel: string;          // "gut", "sehr gut" 
  xp: number;                 // Erfahrungspunkte
  streak: number;             // Tägliche Lernstreak
}
```

### Lernfortschritt
```typescript
interface UserProgress {
  userId: string;
  itemId: string;             // Vokabel oder Grammatik-ID
  strength: number;           // 0.0 - 1.0 Spaced Repetition Stärke
  nextReview: Date;           // Nächster Wiederholungstermin
  isWeak: boolean;            // Schwacher Bereich Flag
}
```

## 🎮 Gamification

### XP-System
- **Vokabel gelernt**: +10 XP
- **Grammatik gemeistert**: +25 XP  
- **Tägliches Ziel erreicht**: +50 XP
- **Streak-Bonus**: +5 XP pro Tag

### Level-Berechnung
```javascript
level = Math.floor(totalXP / 1000) + 1
```

### Badges & Achievements
- Streak-Badges (7, 30, 100 Tage)
- Lektions-Abschluss-Badges
- Perfektion-Badges (100% in Tests)

## 🔐 Sicherheit

- **JWT Tokens**: 7-Tage Gültigkeit mit sicheren Secrets
- **Passwort-Hashing**: bcryptjs mit 12 Salt-Rounds
- **Input Validation**: Umfassende Server-seitige Validierung
- **CORS**: Konfigurierte Cross-Origin Policies

## 🚀 Deployment

### Frontend (Azure Static Web Apps)
```bash
# Build für Produktion
npm run build

# Deploy to Azure Static Web Apps
# Verbinde GitHub Repository mit Azure Portal
```

### Backend (Azure Functions)
```bash
# Deploy Azure Functions
func azure functionapp publish <function-app-name>

# Environment Variables setzen:
# - COSMOS_CONNECTION_STRING
# - JWT_SECRET  
# - AZURE_OPENAI_ENDPOINT
# - AZURE_OPENAI_KEY
```

## 📈 Nächste Schritte

1. **Lesson Content Integration**: Azure Blob Storage für Lektionsinhalte
2. **Advanced Charts**: Recharts für detaillierte Fortschrittsanalyse  
3. **Offline Support**: PWA-Features für Offline-Lernen
4. **Social Features**: Leaderboards und Lerngruppen
5. **Mobile App**: React Native Version

## 🤝 Entwicklung

```bash
# Frontend entwickeln
cd frontend  
npm run dev

# Backend entwickeln  
cd backend
npm run watch    # TypeScript Watch Mode
npm start       # Azure Functions local

# Beide gleichzeitig mit API-Proxy auf http://localhost:3000
```

## 📝 Lizenz

MIT License - siehe [LICENSE](LICENSE) für Details.

---

**Entwickelt mit ❤️ für Lateinlerner**  
*Modern • Intelligent • Effektiv*