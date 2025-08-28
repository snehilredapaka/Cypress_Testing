/// <reference types="cypress"/>
import ContactUsPage from "../../Pages/contactUS";
import TestCasesPage from "../../Pages/TestCasesPage";
import ProductsPage from "../../Pages/ProductPage";
import ProductDetailsPage from "../../Pages/ProductDetails";
import SubscriptionPage from "../../Pages/SubscriptionPage";
import HomePage  from "../../Pages/HomePage" 

describe('Home Page Testing', () => {
  before(() => {
    cy.log('Starting Testing Home Page');
  });

  beforeEach(() => {
    cy.visit('http://automationexercise.com');
  });

  it('Contact Us Test', () => {
    ContactUsPage.navigateToContactUs();
    ContactUsPage.fillContactForm(
      'Snehil Redapaka',
      'Automation',
      'demo@gmail.com',
      'I am learning Automation',
      'users.json'
    );
    ContactUsPage.submitForm();
    ContactUsPage.verifySuccessMessage();
  });

  it('Test Cases Navigation', () => {
    TestCasesPage.navigateToTestCases();
    TestCasesPage.verifyTestCasesPage();
  });

  it.only('Products Navigation Verification', () => {
    HomePage.verifyAndClick(HomePage.productsHeaderLink,'Products')
    ProductsPage.verifyProductsDisplayed();
    ProductsPage.openProduct(3);

    cy.get('.col-sm-9').within(() => {
      ProductDetailsPage.verifyProductName();
      ProductDetailsPage.verifyCategory();
      ProductDetailsPage.verifyPrice();
      ProductDetailsPage.verifyAvailability();
      ProductDetailsPage.verifyCondition();
      ProductDetailsPage.verifyBrand();
    });
  });

  it.only('Search Product', () => {
    HomePage.verifyAndClick(HomePage.productsHeaderLink,'Products')
    ProductsPage.searchProduct('Jeans');
    ProductsPage.verifySearchResults('Jeans');
  });

  it('Home Page Subscription Verification', () => {
    SubscriptionPage.verifySubscriptionSection();
    SubscriptionPage.subscribe('demo123@gmail.com');
    SubscriptionPage.verifySuccessMessage();
  });


  it('Scroll down and scroll up with Arrow verification', () => {
    cy.get('body').should('be.visible');
    cy.scrollTo('bottom',{force:true});
    cy.wait(2000)
    cy.get('.single-widget > h2')
      .should('be.visible')
      .should('have.text', 'Subscription');
    cy.get('#scrollUp')
      .should('be.visible')
      .click({force:true});
    cy.get('.active > :nth-child(1) > h2')
      .should('contain.text', 'Full-Fledged practice website for Automation Engineers');
  });

   it('Scroll down and scroll up with out arrow verification', () => {
    cy.get('body').should('be.visible');
    cy.scrollTo('bottom',{force:true});
    cy.wait(2000)
    cy.get('.single-widget > h2')
      .should('be.visible')
      .should('have.text', 'Subscription');
    cy.scrollTo('top',{force:true})
    cy.get('.active > :nth-child(1) > h2')
      .should('contain.text', 'Full-Fledged practice website for Automation Engineers');
  });
});
