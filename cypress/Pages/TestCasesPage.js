class TestCasesPage {
  testCasesLink = '.shop-menu > .nav > :nth-child(5) > a';

  navigateToTestCases() {
    cy.get(this.testCasesLink).should('be.visible').click();
    cy.url().should('include', '/test_cases');
  }

  verifyTestCasesPage() {
    cy.get('b').should('have.text', 'Test Cases');
  }
}
export default new TestCasesPage();
