class ProductsPage {
  productsLink = '.shop-menu > .nav > :nth-child(2) > a';
  allProductsTitle = '.title';
  searchField = '#search_product';
  searchButton = '#submit_search';

  verifyProductPage() {
    cy.url().should('include', '/products');
    cy.get(this.allProductsTitle).should('have.text', 'All Products');
  }

  verifyProductsDisplayed() {
    cy.get('.product-image-wrapper').should('be.visible').and('have.length.greaterThan', 0);
  }

  openProduct(index) {
    cy.get(`:nth-child(${index}) > .product-image-wrapper > .choose > .nav > li > a`).click();
  }

  searchProduct(productName) {
    cy.get(this.searchField).type(productName);
    cy.get(this.searchButton).click();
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

  verifySearchResults(productName) {
    cy.get('.features_items').should('be.visible');
    cy.get('.features_items .productinfo p').each(($el) => {
      cy.wrap($el).invoke('text').then((text) => {
        expect(text.toLowerCase()).to.include(productName.toLowerCase());
      });
    });
  }
}
export default new ProductsPage();
