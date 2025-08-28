///<reference types="cypress" />

describe('View ports',()=>{
    before(()=>{
        cy.log('view port before method')
    })

   beforeEach('BeFore Each Methods',()=>{
     cy.visit('https://www.google.com')
   })

   it('open in macbook-13',()=>{
     cy.viewport('macbook-13')
     cy.screenshot()
     cy.wait(2000)
   })

    it('open in macbook-15',()=>{
     cy.viewport('macbook-15')
     cy.screenshot()
     cy.wait(2000)
   })

    it('open in iphone -x',()=>{
     cy.viewport('iphone-x')
     cy.screenshot()
     cy.wait(2000)
   })

    it('open in 550,750',()=>{
     cy.viewport(500,750)
     cy.screenshot()
     cy.wait(2000)
   })
})