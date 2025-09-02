
Cypress.Commands.add('loginViaAPI', () => {
  cy.request('POST', '/api/login', {
    username: 'admin',
    password: 'admin123'
  }).then((res) => {
    window.localStorage.setItem('accessToken', res.body.accessToken);
  });
});
