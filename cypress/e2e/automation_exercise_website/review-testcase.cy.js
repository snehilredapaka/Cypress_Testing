/// <reference types="cypress" />

import HomePage from "../../Pages/HomePage";
import ProductDetails from "../../Pages/ProductDetails";
import ProductPage from "../../Pages/ProductPage";

describe('Review Functionality',()=>{

    beforeEach('Home Page Visit',()=>{
        cy.visit('https://automationexercise.com/');
    })

    it(' Add review on a Product',()=>{
       HomePage.verifyHomePage()
       HomePage.verifyAndClick(HomePage.productsHeaderLink,'Products')
       ProductPage.verifyProductPage()
       ProductPage.openProduct('5')
       cy.contains('Write Your Review')
       ProductDetails.writeReview('snehilRedapaka','snehil@gmail.com','This product is amazing')
    })
})