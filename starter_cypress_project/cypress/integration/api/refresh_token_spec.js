
describe('Refresh Token Flow', () => {
  let refreshToken;

  before(() => {
    cy.request('POST', '/api/login', {
      username: 'admin',
      password: 'admin123'
    }).then((res) => {
      refreshToken = res.body.refreshToken;
    });
  });

  it('should refresh access token', () => {
    cy.request('POST', '/api/refresh', {
      refreshToken: refreshToken
    }).then((res) => {
      expect(res.status).to.eq(200);
      const newAccessToken = res.body.accessToken;

      cy.request({
        method: 'GET',
        url: '/api/protected',
        headers: {
          Authorization: `Bearer ${newAccessToken}`
        }
      }).its('status').should('eq', 200);
    });
  });
});
