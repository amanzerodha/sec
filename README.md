# InvestRight trading starter

This workspace contains a lightweight trading UI that can be pointed at an InvestRight-compatible API endpoint for:

- configuring the API base URL and access token
- fetching a quote for a symbol
- submitting a simple buy or sell order

## Notes from the docs review

The public InvestRight documentation page exposed a high-level overview of the platform and the API response structure, but it did not publish a full endpoint catalog in the crawlable content. To keep the app useful, the UI uses configurable endpoints with explicit auth headers so you can wire it to the correct InvestRight routes once you have the real credentials and endpoint paths.

## Run locally

```bash
npm install
npm test
npm start
```

Then open http://localhost:3000.

## AWS deployment notes

The app is ready for AWS EC2 deployment. It listens on the PORT environment variable and binds to 0.0.0.0 so it can be reached from your public IP or domain.

Use these callback URLs after deployment:

- http://YOUR_PUBLIC_IP/callback
- http://YOUR_PUBLIC_IP/postback

If you are using HTTPS, replace http with https.

## What to replace with real credentials

- Base URL: the InvestRight API host
- Access token: the real bearer token or API key supplied by the broker
- Quote endpoint: the actual path for market quotes
- Order endpoint: the actual path for order submission
