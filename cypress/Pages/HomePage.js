class HomePage {

  homePageHeaderLink = '.shop-menu > .nav > :nth-child(1) > a'
  productsHeaderLink = '.shop-menu > .nav > :nth-child(2) > a'
  cartHeaderLink = '.shop-menu > .nav > :nth-child(3) > a'
  loginSignUpLink = '.shop-menu > .nav > :nth-child(4) > a'
  testCasesLink = '.shop-menu > .nav > :nth-child(5) > a'
  apiTestingLink = '.shop-menu > .nav > :nth-child(6) > a'
  videoTutorialsLink = '.shop-menu > .nav > :nth-child(7) > a'
  contactUsLink = '.shop-menu > .nav > :nth-child(8) > a'

  
  verifyHomePage() {
        cy.url().should('include','https://automationexercise.com/');
        cy.get(this.homePageHeaderLink)
          .should('be.visible')
          .and('have.css','color','rgb(255, 165, 0)')
  }

  verifyAndClick(selector, expectedText) {
    cy.get(selector)
      .should('be.visible')
      .contains(expectedText)
      .click()
  }


  clickViewProduct(index) {
  cy.get('.features_items .product-image-wrapper .choose .nav li a', { timeout: 10000 })
    .eq(index - 1)   // because eq() is 0-based
    .scrollIntoView()
    .should('be.visible')
    .click()
  }

  addProductToCart(index, isLast = false) {
    cy.get(`.features_items > .col-sm-4:nth-child(${index}) .productinfo`).trigger('mouseover')
    cy.get(`.features_items > .col-sm-4:nth-child(${index}) .productinfo .btn`)
      .should('contain.text', 'Add to cart')
      .click()

    cy.get('.modal-content').should('be.visible')
    cy.get('.modal-body > :nth-child(1)')
      .should('have.text', 'Your product has been added to cart.')

    if (!isLast) {
      cy.get('.modal-footer > .btn').contains('Continue Shopping').click()
    }
  }
 
  recommendItemAddToCart(index,isLast = false){
     cy.get(`.active > :nth-child(${index}) > .product-image-wrapper > .single-products > .productinfo > .btn`)
       .should('contain.text', 'Add to cart')
       .click()

      cy.get('.modal-content').should('be.visible')
      cy.get('.modal-body > :nth-child(1)')
        .should('have.text', 'Your product has been added to cart.')
      cy.wait(5000)
      if (!isLast) {
        cy.get('.modal-footer > .btn').contains('Continue Shopping').click()
      }
  }

}

export default new HomePage()
