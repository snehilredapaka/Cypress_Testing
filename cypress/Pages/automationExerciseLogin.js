class automationeExercise_Login {

  emailField = '[data-qa="login-email"]'
  passwordField = '[data-qa="login-password"]'
  loginButton   = '[data-qa="login-button"]'
  errorMessage  = '.login-form > form > p'

  enterEmail(email) {
    cy.get(this.emailField).type(email)
  }

  enterPassword(password) {
    cy.get(this.passwordField).type(password)
  }

  clickLogin() {
    cy.get(this.loginButton)
      .click()
  }

  getErrorMessage() {
    return cy.get(this.errorMessage)
  }
}

export default new automationeExercise_Login()