///<reference types="cypress"/>

class ProductDetails {

   reviewName='#name'
   reviewEmail='#email'
   reviewDesc='#review'
   reviewSubmit='#button-review'


  writeReview(username,email,review){
    cy.get(this.reviewName).should('be.enabled').type(username)
    cy.get(this.reviewEmail).should('be.enabled').type(email)
    cy.get(this.reviewDesc).should('be.enabled').type(review)
    cy.get(this.reviewSubmit).click()
    cy.contains('Thank you for your review.').should('be.visible')
  }

  verifyProductName() {
    cy.get('.product-information > h2')
      .should('be.visible')
      .invoke('text')
      .should('not.be.empty')
  }

  verifyCategory() {
    cy.contains('Category:')
      .should('be.visible')
      .invoke('text')
      .should('match', /Category:\s*\S+/)
  }

  verifyPrice() {
    cy.get(':nth-child(5) > span')
      .should('be.visible')
      .invoke('text')
      .should('match', /Rs\.\s*\d+/)
  }

  verifyAvailability() {
    cy.get('.product-information p')
      .contains('Availability:')
      .parent()
      .invoke('text')
      .should('match', /Availability:\s*\w+/)
  }

  verifyCondition() {
    cy.contains('Condition:')
      .should('be.visible')
      .parent()
      .invoke('text')
      .should('match', /Condition:\s*\S+/)
  }

  verifyBrand() {
    cy.contains('Brand:')
      .should('be.visible')
      .parent()
      .invoke('text')
      .should('match', /Brand:\s*\S+/)
  }

}

export default new ProductDetails()
