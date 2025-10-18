describe('Short 5 – React Router Starterpack', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('navigates between the core routes via the navigation menu', () => {
    cy.contains('Welcome').should('be.visible');

    cy.contains('a', 'About').click();
    cy.location('pathname').should('eq', '/about');
    cy.contains('All there is to know about me').should('be.visible');

    cy.contains('a', 'Home').click();
    cy.location('pathname').should('eq', '/');
    cy.contains('Welcome').should('be.visible');
  });

  it('supports parameterised routes for test pages', () => {
    cy.contains('a', 'test id1').click();
    cy.location('pathname').should('eq', '/test/id1');
    cy.contains('ID:').should('be.visible');
    cy.contains('id1').should('be.visible');

    cy.contains('a', 'test id2').click();
    cy.location('pathname').should('eq', '/test/id2');
    cy.contains('id2').should('be.visible');
  });

  it('maintains global counter state while navigating', () => {
    cy.contains('Current Count: 0').should('be.visible');
    cy.contains('button', '+').click().click();
    cy.contains('Current Count: 2').should('be.visible');

    cy.contains('a', 'About').click();
    cy.location('pathname').should('eq', '/about');

    cy.contains('a', 'Home').click();
    cy.contains('Current Count: 2').should('be.visible');
  });

  it('renders the fallback page for unknown routes', () => {
    cy.visit('/not-a-real-route', { failOnStatusCode: false });
    cy.contains('URL Not Found').should('be.visible');
  });
});
