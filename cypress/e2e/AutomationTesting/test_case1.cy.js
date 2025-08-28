/// <reference types="cypress" />

it('Google Search',function(){
    cy.visit('https://google.com')
    cy.get('#APjFqb').type('Automation Testing step by step{enter}')
    cy.get('[style="width: 304px; height: 78px;"] > div > iframe')
})