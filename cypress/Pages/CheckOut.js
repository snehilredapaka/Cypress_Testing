class CheckOut {

  downloadInvoiceButton='.col-sm-9 > .btn-default'

  downloadInvoiceAndVerify(){
     cy.get(this.downloadInvoiceButton)
       .should('have.text','Download Invoice')
       .click()

     const downloadsFolder = Cypress.config("downloadsFolder");
     const fileName = "invoice.txt";
     cy.readFile(`${downloadsFolder}/${fileName}`, { timeout: 15000 })
       .should("exist");
  }

  verifyAddressAndOrder() {
    cy.contains("Address Details").should("be.visible")
    cy.contains("Review Your Order").should("be.visible")
  }

  addComment(comment) {
    cy.get("textarea[name='message']").type(comment)
  }

  placeOrder() {
    cy.contains("Place Order").click()
  }


  verifyDeliveryAddress(user) {
      cy.get('#address_delivery').within(() => {
      cy.contains(user.firstName).should('exist')
      cy.contains(user.lastName).should('exist')
      cy.contains(user.company).should('exist')
      cy.contains(user.address).should('exist')
      cy.contains(user.city).should('exist')
      cy.contains(user.state).should('exist')
      cy.contains(user.postalCode).should('exist')
      cy.contains(user.country).should('exist')
      cy.contains(user.mobile).should('exist')
    })
  }

  verifyBillingAddress(user) {
      cy.get('#address_invoice').within(() => {
      cy.contains(user.firstName).should('exist')
      cy.contains(user.lastName).should('exist')
      cy.contains(user.company).should('exist')
      cy.contains(user.address).should('exist')
      cy.contains(user.city).should('exist')
      cy.contains(user.state).should('exist')
      cy.contains(user.postalCode).should('exist')
      cy.contains(user.country).should('exist')
      cy.contains(user.mobile).should('exist')
    })
  }

}

export default new CheckOut()
