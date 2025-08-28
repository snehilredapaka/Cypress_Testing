class Login_page {

  usernameField = ':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input'
  passwordField = ':nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-input'
  loginButton   = '.oxd-button'
  errorMessage  = '.oxd-alert-content > .oxd-text'
  userName=':nth-child(10) > a'

  enterUsername(username) {
    cy.get(this.usernameField).type(username)
  }

  enterPassword(password) {
    cy.get(this.passwordField).type(password)
  }

  clickLogin() {
    cy.get(this.loginButton).click()
  }

  getErrorMessage() {
    return cy.get(this.errorMessage)
  }

  verifyLogin(name){
    cy.get(this.userName)
      .contains(name)
  }
}

export default new Login_page()