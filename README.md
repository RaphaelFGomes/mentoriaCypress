# mentoriaCypress
This is a repository to study Cypress.
Wagner Test git

## Requirements

- Node.js 22, 24 or 26+ (Cypress 16 requirement)
- Google Chrome. The bundled Electron browser is deprecated since Cypress 16, so `defaultBrowser` is set to `chrome`.

## Run

```sh
npm ci
npm test
```

`npm ci` also downloads the Cypress binary: `allowScripts` in `package.json` allows the Cypress install script, which npm 12 blocks by default. To open the interactive runner, use `npm run cypress:open`.

## Configuration

`cypress.config.js` keeps public values, such as the site URL, in `expose` (read with `Cypress.expose()`), and credentials in `env` (read with `cy.env()`). `Cypress.env()` was removed in Cypress 16.
