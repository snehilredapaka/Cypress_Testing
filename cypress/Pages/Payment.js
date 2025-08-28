class Payment {
    orderplacedMsg='.col-sm-9 > p'
    heading='.heading'

  fillPaymentDetails({ name, cardNumber, cvc, expiryMonth, expiryYear }) {
    cy.get("[data-qa='name-on-card']").type(name)
    cy.get("[data-qa='card-number']").type(cardNumber)
    cy.get("[data-qa='cvc']").type(cvc)
    cy.get("[data-qa='expiry-month']").type(expiryMonth)
    cy.get("[data-qa='expiry-year']").type(expiryYear)
  }

  verifyPaymentPage(){
    cy.get(this.heading)
      .should('be.visible')
      .and('have.text','Payment')
  }

  confirmPayment() {
    cy.contains("Pay and Confirm Order").click()
    cy.get(this.orderplacedMsg)
      .should('have.text','Congratulations! Your order has been confirmed!')
  
  }
}

export default new Payment()