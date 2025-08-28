/// <reference types="cypress"/>
import Login_page from "../../Pages/Login_page"
import signup from "../../Pages/sign_up"

describe('Automation Exercise Sign up Test',()=>{


    beforeEach('Sign up url',()=>{
         cy.visit('https://automationexercise.com/')
         cy.get('.shop-menu > .nav > :nth-child(4) > a')
          .click()
    })


      const user = {
    name: "Snehil",
    email: `snehil${Date.now()}@gmail.com`,
    password: "Snehil123",
    day: "15",
    month: "March",
    year: "2000",
    firstName: "Snehil",
    lastName: "Redapaka",
    company: "Demo Company",
    address: "123 Test Street",
    country: "India",
    state: "Telangana",
    city: "Hyderabad",
    postalCode: "500001",
    mobile: "9876543210"
  }

    it('Sign up ',()=>{
         signup.fillSignupForm(user)
         Login_page.verifyLogin('Logged in as Snehil')
    })

    it('already Signed Up',()=>{
    cy.get("[data-qa='signup-name']").type('snehil Redapaka')
    cy.get("[data-qa='signup-email']").type('snehil@gmail.com')
    cy.get("[data-qa='signup-button']").click()
    cy.get('.signup-form > form > p')
      .should('have.text','Email Address already exist!')

    })
})