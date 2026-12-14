# Portfolio Website

Portfolio-website bestaande uit een React/Vite frontend en een ASP.NET Core Minimal API backend met PostgreSQL en ASP.NET Identity.

## Technologieën

### Frontend
- React
- Vite
- React Router

### Backend
- ASP.NET Core Minimal API
- Entity Framework Core
- ASP.NET Identity
- PostgreSQL

---

# Projectstructuur

```text
Portfolio/
├── frontend-react/
├── backend/
├── backend.Tests/
├── docker-compose.yml
└── README.md
```

---

# Database configureren

Maak in de backend een `appsettings.json` aan:

```json
{
  "ConnectionStrings": {
    "portofolioDB": "Host=localhost;Port=5432;Database=portfoliowebsite;Username=postgres;Password=jouw_wachtwoord"
  }
}
```

Voer daarna de migraties uit:

```bash
dotnet ef database update
```

---

# Backend starten

Ga naar de backend-map:

```bash
cd backend
```

Start de API:

```bash
dotnet run
```

De API wordt vervolgens beschikbaar op:

```text
https://localhost:5001
```

of

```text
http://localhost:5000
```

(afhankelijk van de lokale configuratie)

---

# Gebruikers en rollen

Registreer eerst een gebruiker via:

```text
POST /register
```

ASP.NET Identity verzorgt:

- Authenticatie
- Autorisatie
- Rolbeheer

Beschikbare rollen:

- User
- Editor
- Admin

Rollen kunnen tijdens ontwikkeling rechtstreeks in PostgreSQL worden toegevoegd of via de seed-functionaliteit worden aangemaakt.

Beveiligde endpoints controleren de rol van de ingelogde gebruiker voordat gegevens gewijzigd mogen worden.

---

# Frontend starten

Ga naar de frontend-map:

```bash
cd frontend-react
```

Installeer de dependencies:

```bash
npm install
```

Start de development server:

```bash
npm run dev
```

Vite start vervolgens een lokale webserver, meestal op:

```text
http://localhost:5173
```

---

# Lokale frontend-backend koppeling

De React-app communiceert met de ASP.NET API via HTTP-requests.

Voorbeeld:

```text
React Component
        │
        ▼
GET /api/projects
        │
        ▼
ASP.NET API
        │
        ▼
PostgreSQL
```

Bij schrijfacties:

```text
React Component
        │
        ▼
POST /api/projects
        │
        ▼
ASP.NET Identity
        │
        ▼
Rolcontrole (Admin)
        │
        ▼
PostgreSQL
```

Identity herkent hierbij de ingelogde gebruiker en controleert of deze voldoende rechten heeft voordat gegevens worden opgeslagen.

---

# Frontend build uitvoeren

Maak een productiebuild:

```bash
npm run build
```

Voorbeelduitvoer:

```text
> portfolio@1.0.0 build
> vite build

✓  build completed

dist/index.html
dist/assets/index-xxxxx.js
dist/assets/index-xxxxx.css
```

De productieversie wordt geplaatst in de map:

```text
dist/
```

---

# Backendtests uitvoeren

Voer alle tests uit met:

```bash
dotnet test
```

Voorbeelduitvoer:

```text
Test Run Successful.

Passed! 32 tests passed.
Failed: 0
Skipped: 0
```

De tests controleren onder andere:

- Registratie
- Login
- Project CRUD
- Blog CRUD
- Autorisatie
- Rolgebaseerde toegang

Alle bestaande backendtests blijven succesvol slagen.

---

# Afbeeldingen

Plaats afbeeldingen in:

```text
frontend-react/public/img/
```

Voorbeelden:

```text
diego.jpeg
github.png
linkedin.png
whoami.jpg
blog.jpg
html-example.jpg
error.png
```

Deze zijn vervolgens bereikbaar via:

```text
/ img/bestandsnaam
```