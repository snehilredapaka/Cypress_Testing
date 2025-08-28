/// <reference types="cypress"/>

import login from "../../Pages/Login_page"

describe ('Login Test Cases',function(){

    before(() => {
    cy.log('Test Suite Setup: Running before all tests')
  })

    beforeEach(function(){
          cy.visit('https://opensource-demo.orangehrmlive.com/')
    })

    it.skip('Login with valid credentials 1',()=>{
        login.enterUsername('Admin')
        login.enterPassword('admin123')
        login.clickLogin()
        cy.url().should('include','/dashboard')
    })

     it.only('Login with valid credentials 2',()=>{
        login.enterUsername('Admin')
        login.enterPassword('admin123')
        login.clickLogin()
        cy.url().should('include','/dashboard')
    })

    it('Login with invalid username',()=>{
        login.enterUsername('Snehil')
        login.enterPassword('admin123')
        login.clickLogin()
        login.getErrorMessage()
         .should('have.text', 'Invalid credentials')
    })

    it('Login with invalid password',()=>{
        login.enterUsername('Admin')
        login.enterPassword('admin')
        login.clickLogin()
        login.getErrorMessage()
            .should('have.text','Invalid credentials')
    })

    after(() => {
    cy.log('Test Suite Teardown: Running after all tests')
    })

})