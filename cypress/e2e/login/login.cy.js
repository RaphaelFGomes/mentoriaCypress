describe('Login tests', () => {
  before(() => {
    cy.visit(Cypress.expose('default_server'));
  });

  it('displays two todo items by default', () => {
    cy.get('.login').click();
    cy.env(['username', 'password']).then(({ username, password }) => {
      cy.get('#email').type(username);
      cy.get('#passwd').type(password);
    });
    cy.get('#SubmitLogin').click();
  })
})
