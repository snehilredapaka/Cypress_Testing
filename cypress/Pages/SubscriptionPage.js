class SubscriptionPage {
  emailInput = '#susbscribe_email';
  subscribeButton = '#subscribe';
  successMessage = '.alert-success';

  verifySubscriptionSection() {
    cy.scrollTo('bottom');
    cy.get('.single-widget > h2').should('have.text', 'Subscription');
  }

  subscribe(email) {
    cy.get(this.emailInput).type(email);
    cy.get(this.subscribeButton).click();
  }

  verifySuccessMessage() {
    cy.get(this.successMessage)
      .should('be.visible')
      .and('contain.text', 'You have been successfully subscribed!');
  }
}
export default new SubscriptionPage();
