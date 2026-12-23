describe('Login tests', () => {
  before(() => {
    cy.visit(`${Cypress.expose('default_server')}/login`);
  });

  it('logs in with valid credentials', () => {
    cy.env(['username', 'password']).then(({ username, password }) => {
      cy.get('#username').type(username);
      cy.get('#password').type(password);
    });
    cy.get('button[type="submit"]').click();
    cy.get('#flash').should('contain', 'You logged into a secure area!');
  })
})
