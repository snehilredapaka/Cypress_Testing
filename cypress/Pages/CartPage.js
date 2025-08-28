/// <reference types="cypress" />

class CartPage {

  cartTable = '#cart_info_table tbody tr';
  cartInfo = '.cart_info';
  cartQuantity = '.cart_quantity button';
  successMessage = '.alert-success';
  viewCartButton = 'View Cart';
  checkOutButton='Proceed To Checkout'
  register_Login='.modal-body > :nth-child(2) > a > u'
  cartDescription='.cart_description'

  clickViewCart() {
    cy.contains(this.viewCartButton).click();
  }

  verifyCartIsVisible() {
    cy.get(this.cartInfo).should('be.visible');
  }

  verifyNumberOfProducts(expectedCount) {
    cy.get(this.cartTable).should('have.length', expectedCount);
  }

  verifyProductRow(rowIndex, expectedQuantity = '1') {
    cy.get(this.cartTable).eq(rowIndex).within(() => {
      cy.get('.cart_price').should('be.visible');
      cy.get('.cart_quantity').should('contain.text', expectedQuantity);
      cy.get('.cart_total').should('be.visible');
    });
  }

  verifyCartPage(){
    cy.url().should('include','/view_cart')
  }

  verifyProductQuantity(expectedQty) {
    cy.get(this.cartQuantity).should('have.text', expectedQty);
  }

  clickCheckOutButton(){
    cy.contains(this.checkOutButton)
      .should('be.visible')
      .click()
  }
  clickRegisterLogin(){
    cy.get(this.register_Login)
      .click()
  }

  removeFromCart(index){
    cy.get(`#product-${index} > .cart_delete > .cart_quantity_delete > .fa`)
     .click()

    return cy.get(`#product-${index}`).should('not.exist');
  }

}

export default new CartPage();
