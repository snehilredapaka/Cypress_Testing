/// <reference types="cypress" />

class BrandsPage {

  brandLink = (brandName) => `a[href*='brand_products/${brandName}']`; 
  brandsSidebar = '.brands_products';
  brandHeader = '.features_items .title';
  productNameSelector = '.features_items .productinfo p';

  clickProductsBtn() {
    cy.get(this.productsBtn).click();
  }

  verifyBrandsVisible() {
    cy.get(this.brandsSidebar)
      .should('be.visible')
      .and('contain.text', 'Brands');
  }

  clickBrand(brandName) {
    cy.get(this.brandsSidebar)
      .contains(brandName)
      .click();
  }

  verifyBrandPage(expectedText) {
    cy.get(this.brandHeader)
      .should('be.visible')
      .and('contain.text', expectedText);
  }

  verifyProductsBelongToBrand(brandName) {
    cy.get('.features_items .productinfo p')
    .should('exist')
    .each(($el) => {
      cy.wrap($el.text().toLowerCase())
        .should('contain', brandName.toLowerCase());
    });
  }

}

export default new BrandsPage();

