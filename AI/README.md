# 🤖 AI Code Reviewer

Een slimme webapplicatie die automatisch code analyseert en verbetert met behulp van kunstmatige intelligentie (OpenAI GPT-4).

## ✨ Features

- 📂 Upload code bestanden (.js, .py, .java, .cpp, etc.)
- 🤖 AI-analyse met gedetailleerde feedback
- 🐛 Bug detection
- 🔒 Security vulnerability check
- ⚡ Performance optimalisatie tips
- 📚 Best practices controle
- 📊 Code statistieken (regels, functies, complexiteit)
- 🔄 Voor/na code vergelijking
- 💾 JSON rapport download
- 🖨️ Print functionaliteit

## 🛠️ Technologieën

- **Backend:** Node.js + Express
- **AI:** OpenAI GPT-4 API
- **File Upload:** Multer
- **View Engine:** EJS
- **Frontend:** Vanilla JavaScript + CSS

## 📋 Vereisten

- Node.js (v16 of hoger)
- NPM of Yarn
- OpenAI API Key

## 🚀 Installatie

### Stap 1: Clone of download het project

```bash
git clone <jouw-repo-url>
cd ai-code-reviewer
```

### Stap 2: Installeer dependencies

```bash
npm install
```

### Stap 3: Maak benodigde mappen

```bash
mkdir uploads reports
```

Of maak een `.gitkeep` bestand in deze mappen:

```bash
touch uploads/.gitkeep reports/.gitkeep
```

### Stap 4: Configureer environment variables

Maak een `.env` bestand in de root:

```env
OPENAI_API_KEY=sk-jouw-api-key-hier
PORT=3000
NODE_ENV=development
```

**OpenAI API Key krijgen:**
1. Ga naar https://platform.openai.com/
2. Maak een account of log in
3. Ga naar API Keys
4. Maak een nieuwe key aan
5. Kopieer de key naar je `.env` bestand

### Stap 5: Start de applicatie

**Development mode (met auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

De applicatie draait nu op: **http://localhost:3000**

## 📁 Project Structuur

```
ai-code-reviewer/
├── server.js                    # Main entry point
├── .env                         # Environment variables
├── .gitignore                   # Git ignore rules
├── package.json                 # Dependencies
├── config/
│   └── openai.js               # OpenAI configuratie
├── middleware/
│   └── upload.js               # Multer file upload
├── routes/
│   └── analyze.js              # API routes
├── controllers/
│   └── analyzeController.js    # Business logic
├── services/
│   ├── aiService.js            # OpenAI API calls
│   └── reportService.js        # Report opslag
├── utils/
│   └── codeStats.js            # Code statistieken
├── public/
│   ├── css/
│   │   └── style.css           # Styling
│   └── js/
│       └── main.js             # Frontend logic
├── views/
│   ├── index.ejs               # Upload pagina
│   └── results.ejs             # Resultaten pagina
├── uploads/                     # Tijdelijke uploads
└── reports/                     # JSON rapporten
```

## 🎯 Gebruik

1. Open http://localhost:3000 in je browser
2. Klik op "Klik om code bestand te selecteren" of sleep een bestand
3. (Optioneel) Selecteer de programmeertaal
4. Klik op "Analyseer Code" 🚀
5. Wacht terwijl de AI je code analyseert
6. Bekijk de resultaten met:
   - Code score (0-10)
   - Statistieken
   - Bugs & problemen
   - Security issues
   - Performance tips
   - Best practices
   - Verbeterde code
7. Download het JSON rapport of print de resultaten

## 🔧 API Endpoints

### POST `/api/analyze`
Upload en analyseer een code bestand.

**Request:**
- `multipart/form-data`
- `codefile`: Het code bestand
- `language` (optioneel): Programmeertaal

**Response:**
```json
{
  "success": true,
  "reportId": 1234567890,
  "report": { ... }
}
```

### GET `/api/report/:id`
Haal een specifiek rapport op.

**Response:**
- HTML pagina met resultaten
- Of JSON als `Accept: application/json` header

### GET `/api/reports`
Lijst van alle rapporten.

**Response:**
```json
{
  "success": true,
  "count": 5,
  "reports": [ ... ]
}
```

## 🎨 Customization

### AI Prompts aanpassen
Bewerk `services/aiService.js` om de AI prompts te customizen.

### Styling aanpassen
Bewerk `public/css/style.css` voor custom styling.

### Toegestane bestandstypes uitbreiden
Voeg extensies toe in `middleware/upload.js`:

```javascript
const allowedExtensions = [
  '.js', '.py', '.java',
  '.nieuw-type' // Voeg hier toe
];
```

## 🐛 Troubleshooting

### "API key niet gevonden" error
- Check of `.env` bestand bestaat
- Controleer of `OPENAI_API_KEY` correct is ingesteld
- Herstart de server na `.env` wijzigingen

### "Bestand te groot" error
- Verhoog de limiet in `middleware/upload.js`:
```javascript
limits: { fileSize: 10 * 1024 * 1024 } // 10MB
```

### "Port 3000 al in gebruik"
- Wijzig de PORT in `.env` naar een andere poort
- Of stop de andere applicatie die port 3000 gebruikt

### OpenAI rate limit errors
- Je hebt je free tier limiet bereikt
- Upgrade je OpenAI account
- Of implementeer rate limiting in de app

## 📊 Code Statistieken

De app berekent automatisch:
- Totaal aantal regels
- Code regels (zonder comments/blank)
- Comment regels
- Blank regels
- Aantal functies
- Aantal variabelen
- Cyclomatic complexity
- Comment ratio (%)

## 🔒 Security

- File type validatie (alleen code bestanden)
- File size limiet (5MB standaard)
- Input sanitization
- Geen permanente opslag van geüploade bestanden
- Environment variables voor sensitive data

## 🎬 Reel Tips

Voor je presentatie video:
1. **Start impactvol** - Laat direct een "voor/na" zien
2. **Laat de AI magic zien** - Focus op de loading en resultaten
3. **Highlight unieke features** - Jouw extra functionaliteit
4. **Gebruik goede muziek** - Energiek maar niet te druk
5. **30 seconden max** - Elke seconde telt!

## 🏆 Extra Features (Bonuspunten!)

Ideeën om je project te verbeteren:
- [ ] Live code preview met syntax highlighting
- [ ] Meertalige feedback (NL/EN toggle)
- [ ] Side-by-side diff viewer
- [ ] User accounts met history
- [ ] Code quality trends over tijd
- [ ] Export naar PDF
- [ ] Dark mode toggle
- [ ] Real-time collaboration
- [ ] GitHub integration
- [ ] Automated testing suggestions

## 📝 Licentie

MIT License - Vrij te gebruiken voor educatieve doeleinden

## 👨‍💻 Auteur

[Jouw Naam]  
Techniek College Rotterdam  
[Jaar]

---

**Gemaakt met ❤️ voor de Ultieme Eindstrijd**