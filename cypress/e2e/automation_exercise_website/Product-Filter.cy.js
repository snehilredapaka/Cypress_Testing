///<reference types='cypress' />
import CategoryPage from "../../Pages/CategoryPage"
import HomePage from "../../Pages/HomePage"
import BrandsPage from "../../Pages/BrandPage"

describe('Filtering Products', () => {

  beforeEach(() => {
    cy.visit('http://automationexercise.com')
  })

  it('View and Verify Category Products',()=>{
    CategoryPage.verifyCategoriesVisible();
    CategoryPage.clickCategory('Women', 'Dress');
    CategoryPage.verifyCategoryPage('Women - Dress Products');
    CategoryPage.clickCategory('Men', 'Tshirts');
    CategoryPage.verifyCategoryPage('Men - Tshirts Products');
  })

  it('should display products when selecting different brands',()=>{
    HomePage.verifyAndClick(HomePage.productsHeaderLink,'Products')
    
    BrandsPage.verifyBrandsVisible();

    BrandsPage.clickBrand('Polo');
    BrandsPage.verifyBrandPage('Brand - Polo Products');

    BrandsPage.clickBrand('Madame');
    BrandsPage.verifyBrandPage('Brand - Madame Products');
  })
})