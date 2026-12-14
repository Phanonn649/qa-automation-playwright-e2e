class LoginPage {
  constructor(page) {
    this.page = page;
    // Sélecteurs de la page de connexion
    this.consentButton = page.getByRole('button', { name: 'Consent' });
    this.emailInput = page.locator('input[data-qa="login-email"]');
    this.passwordInput = page.locator('input[data-qa="login-password"]');
    this.loginButton = page.locator('button[data-qa="login-button"]');
    this.errorMessage = page.locator('p', { hasText: 'Your email or password is incorrect!' });
  }

  async goto() {
    await this.page.goto('/login');
    // Ferme la bannière de cookies RGPD si elle apparaît
    if (await this.consentButton.isVisible()) {
      await this.consentButton.click();
    }
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };
