
export const getAuthToken = () => {
  return cy.request('POST', '/api/login', {
    username: 'admin',
    password: 'admin123'
  }).then((res) => res.body.accessToken);
};
