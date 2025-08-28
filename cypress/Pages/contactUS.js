class ContactUsPage {
  contactUsLink = '.shop-menu > .nav > :nth-child(8) > a';
  nameField = 'input[data-qa="name"]';
  subjectField = 'input[data-qa="subject"]';
  emailField = 'input[data-qa="email"]';
  messageField = 'textarea[data-qa="message"]';
  fileField = 'input[name="upload_file"]';
  submitField = 'input[data-qa="submit-button"]';
  msgField = '.status.alert-success';

  navigateToContactUs() {
    cy.get(this.contactUsLink).should('be.visible').click();
    cy.get(this.contactUsLink).should('have.css', 'color', 'rgb(255, 165, 0)');
    cy.get('div.contact-form > .title').should('contain.text', 'Get In Touch');
  }

  fillContactForm(name, subject, email, message, filePath) {
    cy.get(this.nameField).type(name);
    cy.get(this.subjectField).type(subject);
    cy.get(this.emailField).type(email);
    cy.get(this.messageField).type(message);
    cy.get(this.fileField).attachFile(filePath);
  }

  submitForm() {
    cy.get(this.submitField).click();
  }

  verifySuccessMessage() {
    cy.get(this.msgField).should(
      'have.text',
      'Success! Your details have been submitted successfully.'
    );
  }
}
export default new ContactUsPage();