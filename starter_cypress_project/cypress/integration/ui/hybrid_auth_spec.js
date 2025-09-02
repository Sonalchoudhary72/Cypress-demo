
describe('UI + API Hybrid Auth Test', () => {
  it('should login via UI and access protected API', () => {
    cy.visit('/login');
    cy.get('#username').type('admin');
    cy.get('#password').type('admin123');
    cy.get('form').submit();

    cy.window().then((win) => {
      const token = win.localStorage.getItem('accessToken');
      expect(token).to.exist;

      cy.request({
        method: 'GET',
        url: '/api/protected',
        headers: {
          Authorization: `Bearer ${token}`
        }
      }).its('status').should('eq', 200);
    });
  });
});
