# 🧪 QA Automation E2E & Contrôle SQL — Playwright

[![Playwright Tests](https://github.com)](https://github.com)

Projet d'automatisation de Tests de Non-Régression (TNR) End-to-End sur l'application e-commerce **Automation Exercise**, couplé à un contrôle d'intégrité des données en **SQL (SQLite)** et une exécution continue via **GitHub Actions**.

## 🛠️ Stack Technique
* **Framework :** Playwright (TypeScript)
* **Architecture :** Page Object Model (POM)
* **Base de données :** SQLite (vérification de cohérence post-commande)
* **CI/CD :** GitHub Actions

## 📂 Architecture du Projet

qa-automation-playwright-e2e/
├── .github/workflows/
│   └── playwright.yml        # Pipeline CI/CD (exécution automatique)
├── pages/                    # Page Object Model (sélecteurs et actions UI)
│   ├── LoginPage.ts
│   ├── ProductsPage.ts
│   └── CheckoutPage.ts
├── tests/                    # Scénarios de tests automatisés
│   ├── auth.spec.ts          # Inscription, connexion valide/invalide
│   └── order-flow.spec.ts    # Parcours d'achat complet & paiement
├── data/                     # Jeux de données externalisés (JSON)
│   └── users.json
├── sql/                      # Scripts de contrôle base de données
│   └── verify_orders.sql
├── playwright.config.ts      # Configuration Playwright
└── package.json

## 🚀 Installation et Exécution locale

1. **Cloner le dépôt :**
   ```bash
   git clone https://github.com
   cd qa-automation-playwright-e2e

2. **Installer les dépendances et les navigateurs :**
   ```bash
   npm install
   npx playwright install
  
3. **Lancer la suite de tests :**
   ```bash
   npx playwright test
   
4. **Afficher le rapport d'exécution HTML :**
     ```bash
   npx playwright show-report
  
   npx playwright show-report
   ```
