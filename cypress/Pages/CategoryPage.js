/// <reference types="cypress" />

class CategoryPage {

  categorySidebar = '.left-sidebar';
  categoryHeader = '.features_items .title';

  verifyCategoriesVisible() {
    cy.get(this.categorySidebar)
      .should('be.visible')
      .and('contain.text', 'Category');
  }

  clickCategory(mainCategory, subCategory) {
    cy.contains(mainCategory).click();
    cy.contains(subCategory).click();
  }

  verifyCategoryPage(expectedText) {
    cy.get(this.categoryHeader)
      .should('be.visible')
      .and('contain.text', expectedText);
  }
}

export default new CategoryPage();
