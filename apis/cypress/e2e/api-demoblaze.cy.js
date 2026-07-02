describe('Pruebas de API - Demoblaze (signup y login)', () => {
  const testUser = `qauser_${Date.now()}`;
  const testPassword = 'Password123!';
  const wrongPassword = 'ClaveIncorrecta999';

  it('Caso 1: Crear un nuevo usuario en signup', () => {
    cy.request({
      method: 'POST',
      url: '/signup',
      body: { username: testUser, password: testPassword },
      failOnStatusCode: false,
    }).then((response) => {
      cy.writeFile('cypress/api-results/caso1-signup-nuevo.json', {
        request: { username: testUser, password: testPassword },
        status: response.status,
        body: response.body,
      });

      expect(response.status).to.eq(200);
      expect(response.body).to.eq('');
    });
  });

  it('Caso 2: Intentar crear un usuario ya existente', () => {
    cy.request({
      method: 'POST',
      url: '/signup',
      body: { username: testUser, password: testPassword },
      failOnStatusCode: false,
    }).then((response) => {
      cy.writeFile('cypress/api-results/caso2-signup-existente.json', {
        request: { username: testUser, password: testPassword },
        status: response.status,
        body: response.body,
      });

      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('errorMessage');
      expect(response.body.errorMessage).to.eq('This user already exist.');
    });
  });

  it('Caso 3: Usuario y password correcto en login', () => {
    cy.request({
      method: 'POST',
      url: '/login',
      body: { username: testUser, password: testPassword },
      failOnStatusCode: false,
    }).then((response) => {
      cy.writeFile('cypress/api-results/caso3-login-correcto.json', {
        request: { username: testUser, password: testPassword },
        status: response.status,
        body: response.body,
      });

      expect(response.status).to.eq(200);
      expect(response.body).to.be.a('string');
      expect(response.body).to.include('Auth_token:');
    });
  });

  it('Caso 4: Usuario y password incorrecto en login', () => {
    cy.request({
      method: 'POST',
      url: '/login',
      body: { username: testUser, password: wrongPassword },
      failOnStatusCode: false,
    }).then((response) => {
      cy.writeFile('cypress/api-results/caso4-login-incorrecto.json', {
        request: { username: testUser, password: wrongPassword },
        status: response.status,
        body: response.body,
      });

      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('errorMessage');
      expect(response.body.errorMessage).to.eq('Wrong password.');
    });
  });
});
