# Interest Rate Calculator

A web calculator that computes simple interest from a principal amount, an annual rate and a time period in years.

## Features

- Calculates the total interest and the total amount (principal + interest).
- Converts every input to a number before calculating, and shows a message when an input is invalid.
- SEO: page title, meta description and an `<h1>` heading. Includes a favicon.
- Unit tests with Jasmine and a production bundle with Webpack.

## Usage

Open `index.html` in a browser, enter the values and select **Calculate**.

## Development

```bash
npm install
npx jasmine   # run the unit tests
npx webpack   # build the distributable bundle into dist/
```
