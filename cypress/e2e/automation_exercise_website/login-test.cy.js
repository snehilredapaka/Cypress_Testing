/// <reference types="cypress"/>
import login from "../../Pages/automationExerciseLogin"
import HomePage from "../../Pages/HomePage"
import Login_page from "../../Pages/Login_page"


describe('Automation Exercise Login Test',()=>{

        let loginData;

        before(() => {
            cy.fixture('LoginData').then((data) => {
               loginData = data;
            })
            cy.log('Test Suite SetUp: Running after all tests')
        })

        beforeEach('Login url',()=>{
           cy.visit('https://automationexercise.com/')
           HomePage.verifyAndClick(HomePage.loginSignUpLink,'Signup / Login')
        })

        it('Login with valid credentials ',()=>{
           login.enterEmail(loginData.validUser.email)
           login.enterPassword(loginData.validUser.password)
           login.clickLogin()
           Login_page.verifyLogin(` Logged in as ${loginData.validUser.username}`)
           HomePage.verifyAndClick(HomePage.productsHeaderLink,'Products')
           cy.url().should('include','/products')
       })
   
   
       it('Login with invalid username',()=>{
           login.enterEmail(loginData.invalidUser.email)
           login.enterPassword(loginData.invalidUser.password)
           login.clickLogin()
           login.getErrorMessage()
            .should('have.text', loginData.errorMessage)
       })
   
       it('Login with invalid password',()=>{
           login.enterEmail(loginData.invalidPassword.email)
           login.enterPassword(loginData.invalidPassword.password)
           login.clickLogin()
           login.getErrorMessage()
               .should('have.text',loginData.errorMessage)
       })
   
       after(() => {
       cy.log('Test Suite Teardown: Running after all tests')
       })
})