/**
 * Login command with session caching for performance
 * @param {string} email - User email
 * @param {string} password - User password
 */
Cypress.Commands.add('login', (email, password) => {
  cy.session([email, password], () => {
    cy.request({
      method: 'POST',
      url: `${Cypress.env('apiUrl')}/users/login`,
      body: { email, password }
    }).then((response) => {
      expect(response.status).to.eq(200);
      window.localStorage.setItem('token', response.body.access_token);
    });
  });
});

/**
 * UI-based login command (for testing login flow specifically)
 * @param {string} email - Email address
 * @param {string} password - Password
 */
Cypress.Commands.add('loginViaUI', (email, password) => {
  cy.visit('/auth/login');
  cy.get('[data-test="email"]').clear().type(email);
  cy.get('[data-test="password"]').clear().type(password);
  cy.get('[data-test="login-submit"]').click();
});

/**
 * Add product to cart by name
 * @param {string} productName - Name of product to add
 */
Cypress.Commands.add('addProductToCart', (productName) => {
  cy.contains('.card-title', productName)
    .parents('.card')
    .find('[data-test="add-to-cart"]')
    .click();
  cy.get('[data-test="toast-message"]')
    .should('contain', 'Product added to shopping cart');
});

/**
 * Search for a product
 * @param {string} searchTerm - Search term
 */
Cypress.Commands.add('searchProduct', (searchTerm) => {
  cy.get('[data-test="search-query"]').clear().type(searchTerm);
  cy.get('[data-test="search-submit"]').click();
});

/**
 * Apply category filter
 * @param {string} category - Category name
 */
Cypress.Commands.add('filterByCategory', (category) => {
  cy.get('[data-test="category-filter"]')
    .contains(category)
    .click();
});

/**
 * Apply price range filter
 * @param {number} min - Minimum price
 * @param {number} max - Maximum price
 */
Cypress.Commands.add('filterByPriceRange', (min, max) => {
  cy.get('[data-test="price-min"]').clear().type(min);
  cy.get('[data-test="price-max"]').clear().type(max);
  cy.get('[data-test="price-submit"]').click();
});

/**
 * Sort products
 * @param {string} sortOption - Sort option (Name, Price, etc.)
 */
Cypress.Commands.add('sortProducts', (sortOption) => {
  cy.get('[data-test="sort"]').select(sortOption);
});

/**
 * Navigate to page via header menu
 * @param {string} menuItem - Menu item text
 */
Cypress.Commands.add('navigateTo', (menuItem) => {
  cy.get('nav').contains(menuItem).click();
});

/**
 * Clear cart contents
 */
Cypress.Commands.add('clearCart', () => {
  cy.visit('/checkout/cart');
  cy.get('body').then(($body) => {
    if ($body.find('[data-test="cart-item"]').length > 0) {
      cy.get('[data-test="cart-item"]').each(() => {
        cy.get('[data-test="delete"]').first().click();
      });
    }
  });
});

/**
 * Wait for page to be fully loaded
 */
Cypress.Commands.add('waitForPageLoad', () => {
  cy.get('body').should('not.have.class', 'loading');
  cy.get('[data-test="loading"]').should('not.exist');
});

/**
 * Verify toast message
 * @param {string} message - Expected message text
 */
Cypress.Commands.add('verifyToast', (message) => {
  cy.get('[data-test="toast-message"]')
    .should('be.visible')
    .and('contain', message);
});

/**
 * Take screenshot with naming convention
 * @param {string} name - Screenshot name
 */
Cypress.Commands.add('takeScreenshot', (name) => {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  cy.screenshot(`${name}_${timestamp}`);
});