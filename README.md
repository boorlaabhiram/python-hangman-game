# 🎮 HANGMAN.EXE — Modern Python Flask Web Application

A sleek, responsive dark-themed Hangman web application built with a **Python Flask** serverless REST backend and a modern glassmorphic frontend UI. Fully deployable on **Vercel**.

---

## 🌟 Features

- **Classic Game Rules**:
  - Random secret word selection from Python predefined database
  - Maximum **6 incorrect guesses**
  - Instant win/loss status evaluation with score calculations
  - Word hints and category tags
- **Interactive SVG Hangman**:
  - Step-by-step vector drawing (Gallows Stand ➔ Head ➔ Body ➔ Left Arm ➔ Right Arm ➔ Legs) with glowing neon CSS effects
- **Modern UI & Animations**:
  - Dark mode (`#0F172A`) with animated gradient mesh background
  - Glassmorphism cards with backdrop blur and soft glow shadows
  - Letter reveal bounce animation and wrong-guess shake feedback
  - Celebration canvas confetti particle explosion on winning
- **On-Screen & Physical Keyboard**:
  - Clickable virtual A–Z keyboard buttons
  - Physical hardware keyboard support (`keydown` listener)
- **Modals**:
  - 🎉 Win Modal with score summary and word reveal
  - 💀 Game Over Modal with correct word reveal
  - 📜 Rules & Instructions Modal
- **Vercel Serverless Ready**:
  - Configured with `vercel.json` and `@vercel/python` builder

---

## 🛠️ Technologies & Stack

- **Backend**: Python 3.10+, Flask 3.0, Flask-CORS
- **Frontend**: HTML5, CSS3 (Flexbox, CSS Grid, Glassmorphism, Animations), Vanilla JavaScript (ES6+)
- **Deployment**: Vercel Serverless Functions (`api/index.py`)

---

## 📁 Folder Structure

```
.
├── api/
│   └── index.py            # Python Flask Backend & Serverless API Routes
├── templates/
│   └── index.html          # Main HTML5 Frontend Template
├── static/
│   ├── style.css           # Glassmorphism Dark Theme Stylesheet & Animations
│   └── script.js           # Vanilla JS Game Controller & Confetti Engine
├── vercel.json             # Vercel Deployment & Route Configuration
├── requirements.txt        # Python Dependencies (Flask, Flask-CORS, Gunicorn)
├── README.md               # Project Documentation
└── .gitignore              # Git Ignore Rules
```

---

## 💻 Running Locally

### Prerequisites
- Python 3.10 or higher
- `pip` package manager

### Steps

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/your-username/hangman-flask-app.git
   cd hangman-flask-app
   ```

2. **Create & Activate a Virtual Environment**:
   ```bash
   python -m venv venv
   source venv/bin/activate   # On Windows: venv\Scripts\activate
   ```

3. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Start the Flask Server**:
   ```bash
   python api/index.py
   ```

5. **Open in Browser**:
   Navigate to `http://localhost:3000` or `http://localhost:5000` to play!

---

## 🚀 Deploying to Vercel

1. **Install Vercel CLI** (or import directly via Vercel GitHub Integration):
   ```bash
   npm i -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```
   Or push your repository to GitHub and click **New Project** in the [Vercel Dashboard](https://vercel.com/dashboard). Vercel will automatically detect `vercel.json` and deploy `api/index.py` as a serverless function!

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for details.
<img width="749" height="473" alt="Screenshot 2026-08-01 005322" src="https://github.com/user-attachments/assets/68c1bbeb-9cb1-4fc1-af1a-c72beeb3bcd2" />
<img width="736" height="458" alt="Screenshot 2026-08-01 005355" src="https://github.com/user-attachments/assets/0dea8170-343c-4075-a3e3-ac9ea30415ac" />
<img width="946" height="562" alt="Screenshot 2026-08-01 005124" src="https://github.com/user-attachments/assets/d8b90b79-b4b9-4543-9414-260442a0c309" />
