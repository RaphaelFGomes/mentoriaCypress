const { defineConfig } = require("cypress");

module.exports = defineConfig({
  // Public values, read in the tests with Cypress.expose()
  expose: {
    default_server: 'http://www.automationpractice.com'
  },
  // Sensitive values, read in the tests with cy.env()
  env: {
    username: 'carlosouzapsi@gmail.com',
    password: '123456'
  },
  // Electron is deprecated as a test browser since Cypress 16
  defaultBrowser: 'chrome',
  retries: {
    runMode: 0,
    openMode: 0
  },
  defaultCommandTimeout: 60000,
  requestTimeout: 60000,
  responseTimeout: 60000,
  viewportWidth: 1280,
  viewportHeight: 720,
  video: false,
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    }
  }
});
