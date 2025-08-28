/// <reference types="cypress" />
import homePage from "../../Pages/HomePage";
import ProductPage from "../../Pages/ProductPage";
import cartPage from "../../Pages/CartPage";
import signup from "../../Pages/sign_up";
import Login_page from "../../Pages/Login_page";
import CheckOut from "../../Pages/CheckOut.js";
import payment from "../../Pages/Payment.js";

describe('Check-Out Functionality',()=>{

    
  const user = {
    name: "Snehil",
    email: `snehil${Date.now()}@gmail.com`,
    password: "Snehil123",
    day: "15",
    month: "March",
    year: "2000",
    firstName: "Snehil",
    lastName: "Redapaka",
    company: "Demo Company",
    address: "123 Test Street",
    country: "India",
    state: "Telangana",
    city: "Hyderabad",
    postalCode: "500001",
    mobile: "9876543210"
  }

    beforeEach('Home Page Visit',()=>{
        cy.visit('https://automationexercise.com/');
    })

    it('Place Order Register While Check-Out',()=>{
        
        homePage.verifyHomePage()

        homePage.verifyAndClick(homePage.productsHeaderLink,'Products')
        ProductPage.searchProduct('Jeans')

        ProductPage.addProductToCart(4);

        ProductPage.addProductToCart(5,true)
        
        cartPage.clickViewCart()
        cartPage.verifyCartPage();

        cartPage.clickCheckOutButton();
        cartPage.clickRegisterLogin()


        signup.fillSignupForm(user)
        Login_page.verifyLogin('Logged in as Snehil')
        
        homePage.verifyAndClick(homePage.cartHeaderLink,'Cart')
        cartPage.clickCheckOutButton();
        CheckOut.verifyAddressAndOrder()
        CheckOut.addComment('Hello plz make sure that the package should be safe')
        CheckOut.placeOrder()

        payment.fillPaymentDetails({
        name: user.firstName + " " + user.lastName,
        cardNumber: "4111111111111111",
        cvc: "123",
        expiryMonth: "12",
        expiryYear: "2026"
        })
        payment.confirmPayment()
    })


    it('Place Order: Register Before Check Out',()=>{
        
        homePage.verifyHomePage()
        homePage.verifyAndClick(homePage.loginSignUpLink,'Signup / Login')
        signup.fillSignupForm(user)
        Login_page.verifyLogin('Logged in as Snehil')

        homePage.addProductToCart(3)
        homePage.addProductToCart(5, true)
        
        cartPage.clickViewCart()
        cartPage.verifyCartPage();

        cartPage.clickCheckOutButton();
        CheckOut.verifyAddressAndOrder()     
        CheckOut.addComment('Hello plz make sure that the package should be safe')
        CheckOut.placeOrder()

        payment.fillPaymentDetails({
        name: user.firstName + " " + user.lastName,
        cardNumber: "4111111111111111",
        cvc: "123",
        expiryMonth: "12",
        expiryYear: "2026"
        })
        payment.confirmPayment()
    })

    it('Place Order: Login Before Check Out',()=>{
        
        homePage.verifyHomePage()
        homePage.verifyAndClick(homePage.loginSignUpLink,'Signup / Login')
        
        cy.login("snehil@gmail.com", "Snehil123") 
        Login_page.verifyLogin('Logged in as snehilRedapaka')

        homePage.addProductToCart(3)
        homePage.addProductToCart(5, true)
        
        cartPage.clickViewCart()
        cartPage.verifyCartPage();

        cartPage.clickCheckOutButton();     
        CheckOut.verifyAddressAndOrder()
        CheckOut.addComment('Hello plz make sure that the package should be safe')
        CheckOut.placeOrder()

        payment.fillPaymentDetails({
        name: user.firstName + " " + user.lastName,
        cardNumber: "4111111111111111",
        cvc: "123",
        expiryMonth: "12",
        expiryYear: "2026"
        })
        payment.confirmPayment()
    })

    it('Verify address details in checkout page',()=>{
        
    homePage.verifyHomePage()
    homePage.verifyAndClick(homePage.loginSignUpLink, 'Signup / Login')
    signup.fillSignupForm(user)
    Login_page.verifyLogin(`Logged in as ${user.firstName}`)
    homePage.addProductToCart(3)
    homePage.addProductToCart(5, true)
    cartPage.clickViewCart()
    cartPage.verifyCartPage()
    cartPage.verifyNumberOfProducts(2)
    cartPage.clickCheckOutButton()
    CheckOut.verifyAddressAndOrder()
    CheckOut.verifyDeliveryAddress(user)
    CheckOut.verifyBillingAddress(user)
    CheckOut.addComment('Hello plz make sure that the package should be safe')
    CheckOut.placeOrder()
    payment.verifyPaymentPage()
    payment.fillPaymentDetails({
      name: `${user.firstName} ${user.lastName}`,
      cardNumber: "4111111111111111",
      cvc: "123",
      expiryMonth: "12",
      expiryYear: "2026"
    })
    payment.confirmPayment()
    })

    it('Download Invoice after purchase order',()=>{

    homePage.verifyHomePage()
    homePage.verifyAndClick(homePage.loginSignUpLink, 'Signup / Login')
    signup.fillSignupForm(user)
    Login_page.verifyLogin(`Logged in as ${user.firstName}`)
    homePage.addProductToCart(3)
    homePage.addProductToCart(5, true)
    cartPage.clickViewCart()
    cartPage.verifyCartPage()
    cartPage.verifyNumberOfProducts(2)
    cartPage.clickCheckOutButton()
    CheckOut.verifyAddressAndOrder()
    CheckOut.verifyDeliveryAddress(user)
    CheckOut.verifyBillingAddress(user)
    CheckOut.addComment('Hello plz make sure that the package should be safe')
    CheckOut.placeOrder()
    payment.verifyPaymentPage()
    payment.fillPaymentDetails({
      name: `${user.firstName} ${user.lastName}`,
      cardNumber: "4111111111111111",
      cvc: "123",
      expiryMonth: "12",
      expiryYear: "2026"
    })
    payment.confirmPayment()
    CheckOut.downloadInvoiceAndVerify()
    })
    

})