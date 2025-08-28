/// <reference types="cypress"/>
import login from "../../Pages/automationExerciseLogin"
import HomePage from "../../Pages/HomePage"
import Login_page from "../../Pages/Login_page"

describe('Automation Exercise Logout Test',()=>{

        before(()=>{
            cy.log('Test Suite SetUp: Running after all tests')
        })

        beforeEach('Login url',()=>{
           cy.visit('https://automationexercise.com/')
        })

        it('Logout Functionality',()=>{

            HomePage.verifyHomePage()
            HomePage.verifyAndClick(HomePage.loginSignUpLink,'Signup / Login')
            cy.login('snehil@gmail.com','Snehil123')
            Login_page.verifyLogin(' Logged in as snehilRedapaka')
            cy.get(HomePage.loginSignUpLink)
             .should('be.visible')
             .contains('Logout')
             .click()
           

            cy.url().should('include','/login')
            cy.get(':nth-child(4) > a')
              .should('be.visible')
              .and('have.css', 'color', 'rgb(255, 165, 0)')
         
       })
})