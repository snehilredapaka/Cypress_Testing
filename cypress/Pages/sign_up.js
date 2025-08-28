class Sign_Up {
  passwordField = "[data-qa='password']"
  mrsRadio = "input[value='Mrs']"
  mrRadio = "input[value='Mr']"
  daySelect = "select[data-qa='days']"
  monthSelect = "select[data-qa='months']"
  yearSelect = "select[data-qa='years']"
  checkBox = "input[type='checkbox']"
  firstName = "[data-qa='first_name']"
  lastName = "[data-qa='last_name']"
  company = "[data-qa='company']"
  address = "[data-qa='address']"
  country = "[data-qa='country']"
  state = "[data-qa='state']"
  city = "[data-qa='city']"
  postalCode = "[data-qa='zipcode']"
  mobileNumber = "[data-qa='mobile_number']"
  createButton = "[data-qa='create-account']"

  fillSignupForm(user) {
    cy.get("[data-qa='signup-name']").type(user.name)
    cy.get("[data-qa='signup-email']").type(`snehil${Date.now()}@gmail.com`)
    cy.get("[data-qa='signup-button']").click()
    cy.get(this.mrRadio).check()
    cy.get(this.passwordField).type(user.password)
    cy.get(this.daySelect).select(user.day)
    cy.get(this.monthSelect).select(user.month)
    cy.get(this.yearSelect).select(user.year)
    cy.get(this.checkBox).first().check()
    cy.get(this.firstName).type(user.firstName)
    cy.get(this.lastName).type(user.lastName)
    cy.get(this.company).type(user.company)
    cy.get(this.address).type(user.address)
    cy.get(this.country).select(user.country)
    cy.get(this.state).type(user.state)
    cy.get(this.city).type(user.city)
    cy.get(this.postalCode).type(user.postalCode)
    cy.get(this.mobileNumber).type(user.mobile)

    cy.get(this.createButton).click()
    cy.get("b").should("have.text", "Account Created!")
    cy.contains("Continue").click()
  }

  verifyLoggedInAs(username) {
    cy.get(".shop-menu").should("contain.text", `Logged in as ${username}`)
  }
}

export default new Sign_Up()
