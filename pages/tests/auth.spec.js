const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Authentification - Automation Exercise', () => {
  test('TC-01 : Connexion refusée avec identifiants invalides', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('faux_utilisateur_qa@test.com', 'MauvaisMotDePasse123');

    await expect(loginPage.errorMessage).toBeVisible();
  });
});
