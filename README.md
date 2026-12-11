# ◈ FinanceIQ — Smart Finance Manager

A full-stack personal finance web app. Users create an account, enter their income, expenses and CIBIL score, and get a financial health check: savings, credit rating, and EMI eligibility for common purchases.

### 🔗 Live demo: **https://financeiq-9mi7.onrender.com**

> Hosted on Render's free plan: if the site has been idle, the first load can take up to a minute while the server wakes up.

---

## ✨ Features

- **Sign up / login** with secure password hashing (bcrypt) and **JWT** authentication
- **Protected dashboard**: only logged-in users can run the analysis
- **Financial health check**: monthly savings and savings rate from income and expenses
- **CIBIL score analysis**: Excellent (750+), Fair (650–749) or Poor (below 650), with advice
- **EMI suggestions**: monthly EMI for a smartphone, laptop and bike at 10% p.a. over 6, 12 or 24 months
- **Recommendation logic**: a product is recommended only if its EMI is under 30% of income and the CIBIL score is 650 or more
- Input validation on both the frontend and the backend

## 🧮 EMI formula

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
P = product price, r = monthly interest rate (10% / 12 / 100), n = tenure in months
```

## 🛠 Tech stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript (Fetch API) |
| Backend | Node.js, Express.js |
| Auth | JSON Web Tokens (jsonwebtoken), bcryptjs |
| Storage | JSON file user store (`users.json`) |
| Hosting | Render |

## 📁 Project structure

```
Financial-management/
├── index.html      ← Login / sign-up page
├── dashboard.html  ← Financial health check form and results
├── script.js       ← Frontend logic (auth, API calls, rendering results)
├── style.css       ← All styles
├── server.js       ← Express server: serves pages and mounts the API
├── routes.js       ← API routes: /api/signup, /api/login, /api/calculate
├── db.js           ← User store with bcrypt password hashing
└── package.json
```

## 🌐 API endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/signup` | Create an account, returns a JWT |
| POST | `/api/login` | Log in, returns a JWT |
| POST | `/api/calculate` | Financial analysis (needs `Authorization: Bearer <token>`) |

## ▶️ Run locally

```bash
npm install
npm start
# open http://localhost:3000
```

## 👤 Author

**Govula Goutham Reddy** — B.Tech CSE, SR University

[GitHub](https://github.com/govulagouthamreddy) · [LinkedIn](https://www.linkedin.com/in/govulagouthamreddy)
