///<reference types='cypress'/>
import login from "../../Pages/Login_page"


describe('Browser Functions', () => {

  it('functions', () => {
   
    cy.visit('https://opensource-demo.orangehrmlive.com/',{ failOnStatusCode: false })

    login.enterUsername('Admin')
    login.enterPassword('admin123')
    login.clickLogin()

    cy.contains('Admin').click()

    cy.go('back')
    cy.wait(2000)
    cy.go('forward')

    //cy.go(-1)   for back
    //cy.go(1)    for forward
    
   
  })

})
