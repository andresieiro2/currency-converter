# Currency Converter

A simple currency converter built with React and TypeScript using Vite, as per the code challenge requirements.

## Requirements

- Node.js 18+
- npm or yarn
- A free API key from [CurrencyAPI](https://currencyapi.com/)


## Features

- **Currency Selection**: Responsive dropdown selectors for "From" and "To" currencies, populated from CurrencyAPI
   - On desktop, "From" and "To" fields are side by side; on mobile, they stack vertically for usability
- **Amount Input**: Formatted input with money mask (positive numbers, up to 2 decimal places)
- **Optional Date**: Toggle button to show/hide date input for historical conversion (cannot be future date)
- **Convert Button**: Full-width green button with validation
- **Swap Currencies**: Full-width blue button with horizontal arrows to swap From/To currencies
- **Display Result**: Shows conversion result with 2 decimal places
- **Error Handling**: Comprehensive error messages for API failures, validation, and missing default currencies
- **Global Loader**: Fullscreen spinner overlay with dark background appears during all API requests
- **Responsive Layout**: Modern, mobile-friendly design with breakpoints for optimal usability
- **API Integration**: Fetches all available currencies and rates from CurrencyAPI, with fallbacks handled gracefully

## Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Get a free API key from [CurrencyAPI](https://currencyapi.com/):
   - Sign up for a free account
   - Go to your dashboard and copy the API key
   - Note: Free tier allows limited requests per month
4. Create a `.env` file in the root directory with the following content:
   ```
   VITE_CURRENCY_API_KEY=your_api_key_here
   VITE_API_BASE_URL=https://api.currencyapi.com/v3
   ```
   Replace `your_api_key_here` with your actual API key from CurrencyAPI.
   - The `VITE_API_BASE_URL` is already set to the correct endpoint.
   - If the API key is invalid or missing, the app will show an error message and won't load currencies.
5. Run the development server: `npm run dev`
6. Open `http://localhost:5173` in your browser

## Build

To build for production: `npm run build`

To preview the production build: `npm run preview`

## Development

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build
- `npm run lint`: Run ESLint

## Usage

1. Select source and target currencies from the dropdowns
2. Enter the amount to convert
3. Optionally set a specific date for historical rates using the "📅 Set specific date" button
4. Click "Convert" to get the result
5. Use "Swap ↔" to switch currencies
6. Errors will be displayed below the form if any issues occur

- React 18 with TypeScript
- Vite for build tooling
- Styled Components for custom dark theme styling (no external component libraries)
- CurrencyAPI for real-time currency data
- React Number Format for input masking

## API

Uses CurrencyAPI for:
- Fetching available currencies
- Getting conversion rates (latest or historical)

No other APIs or strategies are used for currencies or rates.

## Troubleshooting

- **API Key Issues**: Ensure your `.env` file has the correct `VITE_CURRENCY_API_KEY`. Free tier has request limits.
- **No Currencies Loaded**: Check console for API errors. The app requires a valid API key to load currencies.
- **Date Validation**: Dates cannot be in the future. The app validates this before conversion.
- **Build Issues**: Ensure Node.js 18+ is installed. Run `npm install` to install dependencies.
