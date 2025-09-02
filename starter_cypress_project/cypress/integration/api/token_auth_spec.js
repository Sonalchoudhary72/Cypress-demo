
describe('Token Authentication API Test', () => {
  let accessToken;

  before(() => {
    cy.request('POST', '/api/login', {
      username: 'admin',
      password: 'admin123'
    }).then((res) => {
      accessToken = res.body.accessToken;
    });
  });

  it('should access protected endpoint', () => {
    cy.request({
      method: 'GET',
      url: '/api/protected',
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    }).its('status').should('eq', 200);
  });
});
