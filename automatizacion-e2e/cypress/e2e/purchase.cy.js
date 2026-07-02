describe('Flujo de compra en Demoblaze', () => {
  beforeEach(() => {
    cy.on('window:alert', () => true);
    cy.visit('/');
  });
  it('Agrega dos productos, visualiza el carrito y finaliza la compra', () => {
    cy.contains('a', 'Samsung galaxy s6').click();
    cy.get('.name').should('contain.text', 'Samsung galaxy s6');
    cy.contains('a', 'Add to cart').click();
    cy.wait(1000);
    cy.visit('/');
    cy.contains('a', 'Nokia lumia 1520').click();
    cy.get('.name').should('contain.text', 'Nokia lumia 1520');
    cy.contains('a', 'Add to cart').click();
    cy.wait(1000);
    cy.get('#cartur').click();
    cy.url().should('include', '/cart.html');
    cy.get('#tbodyid tr', { timeout: 10000 }).should('have.length', 2);
    cy.get('#tbodyid').within(() => {
      cy.contains('td', 'Samsung galaxy s6').should('be.visible');
      cy.contains('td', 'Nokia lumia 1520').should('be.visible');
    });
    cy.contains('button', 'Place Order').click();
    cy.get('#orderModal').should('be.visible');
    cy.wait(500);
    cy.get('#name').type('Wilson Cabrera');
    cy.get('#country').type('Ecuador');
    cy.get('#city').type('Quito');
    cy.get('#card').type('4111111111111111');
    cy.get('#month').type('12');
    cy.get('#year').type('2027');
    cy.contains('button', 'Purchase').click();
    cy.get('.sweet-alert', { timeout: 15000 }).should('be.visible');
    cy.get('.sweet-alert h2').should('contain.text', 'Thank you for your purchase!');
    cy.get('.sweet-alert p').should('be.visible');
    cy.get('.sweet-alert').contains('button', 'OK').click();
  });
});
