/// <reference types="cypress" />
import HomePage from "../../Pages/HomePage"
import ProductDetails from "../../Pages/ProductDetails"
import CartPage from "../../Pages/CartPage"
import ProductPage from "../../Pages/ProductPage"
import Login_page from "../../Pages/Login_page"

describe('Cart Testing', () => {

  beforeEach(() => {
    cy.visit('http://automationexercise.com')
  })

  it('Verify cart Subscription', () => {
    cy.get('body').should('be.visible')
    cy.get('.shop-menu > .nav > :nth-child(1) > a')
      .should('be.visible')
      .and('have.css', 'color', 'rgb(255, 165, 0)')

    cy.get('.shop-menu > .nav > :nth-child(3) > a').click()

    cy.get('.shop-menu > .nav > :nth-child(3) > a')
      .should('be.visible')
      .and('have.css', 'color', 'rgb(255, 165, 0)')

    cy.scrollTo('bottom')

    cy.get('#susbscribe_email').type('demo123@gmail.com')
    cy.get('#subscribe').click()

    cy.get(CartPage.successMessage)
      .should('be.visible')
      .and('contain.text', 'You have been successfully subscribed!')
  })


  it('Add to Cart Test', () => {
    HomePage.verifyAndClick(HomePage.homePageHeaderLink, 'Home')
    HomePage.verifyAndClick(HomePage.productsHeaderLink, 'Products')

    HomePage.addProductToCart(3)
    HomePage.addProductToCart(6, true)

    CartPage.clickViewCart()

    CartPage.verifyNumberOfProducts(2)

    CartPage.verifyProductRow(0, '1')
    CartPage.verifyProductRow(1, '1')
  })


  it('Add to Cart with Quantity', () => {
    HomePage.verifyAndClick(HomePage.homePageHeaderLink, 'Home')
    HomePage.clickViewProduct(2)

    ProductDetails.verifyProductName()

    cy.get('#quantity').clear().type('4')

    cy.contains('button', 'Add to cart').click()

    CartPage.clickViewCart()
    CartPage.verifyCartIsVisible()
    CartPage.verifyProductQuantity('4')
  })

  it('Remove Products From Cart',()=>{
    HomePage.verifyAndClick(HomePage.homePageHeaderLink, 'Home')
    HomePage.verifyAndClick(HomePage.productsHeaderLink, 'Products')

    ProductPage.searchProduct('Shirts')
    ProductPage.addProductToCart(3)
    ProductPage.addProductToCart(7,true)
    CartPage.clickViewCart()

    CartPage.verifyCartPage()
    CartPage.verifyCartIsVisible()
    CartPage.verifyNumberOfProducts(2)

    CartPage.verifyProductRow(0, '1')
    CartPage.verifyProductRow(1, '1')
    CartPage.removeFromCart('2').then(()=>{
      cy.log('Product Has been Removed from cart')
    })
  })


  it('Search Products and verify Cart after Login',()=>{
        HomePage.verifyHomePage()

        HomePage.verifyAndClick(HomePage.productsHeaderLink,'Products')
        ProductPage.searchProduct('Jeans')
        ProductPage.verifySearchResults('Jeans')
        ProductPage.addProductToCart(4);
        ProductPage.addProductToCart(5,true)
        CartPage.clickViewCart()
        CartPage.verifyCartPage()
        CartPage.verifyNumberOfProducts('2')
        HomePage.verifyAndClick(HomePage.loginSignUpLink,'Signup / Login')
        cy.login("snehil@gmail.com", "Snehil123") 
        Login_page.verifyLogin('Logged in as snehilRedapaka')
        HomePage.verifyAndClick(HomePage.cartHeaderLink,'Cart')
        CartPage.verifyNumberOfProducts('2')
  })

  it('Add to cart from Recommended items',()=>{
        cy.scrollTo('bottom')
        cy.get('.recommended_items > .title')
        HomePage.recommendItemAddToCart('3',false)
        HomePage.recommendItemAddToCart('1',true)
        CartPage.clickViewCart()
        CartPage.verifyNumberOfProducts('2')
  })

})
