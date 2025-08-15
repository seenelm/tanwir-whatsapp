# Meta Webhook Server

A Node.js server to accept and process webhooks from Meta platforms (Facebook, Instagram, WhatsApp).

## Features

- Webhook verification endpoint for Meta platforms
- Event handling for different Meta platforms (Facebook Pages, Instagram, WhatsApp)
- Environment variable configuration
- Development mode with auto-reload

## Prerequisites

- Node.js (v14 or higher recommended)
- npm or yarn
- ngrok or similar tool for exposing local server to the internet (for development)

## Installation

1. Clone this repository:
   ```
   git clone <repository-url>
   cd meta-webhook-server
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the root directory and add your configuration:
   ```
   PORT=3000
   WEBHOOK_VERIFY_TOKEN=your_custom_verification_token
   ```

## Usage

### Development Mode

Run the server with auto-reload on file changes:

```
npm run dev
```

### Production Mode

Run the server in production mode:

```
npm start
```

## Exposing Your Local Server

For testing webhooks locally, you need to expose your local server to the internet. You can use tools like ngrok:

1. Install ngrok:
   ```
   npm install -g ngrok
   ```

2. Expose your local server:
   ```
   ngrok http 3000
   ```

3. Use the provided HTTPS URL in Meta's developer portal for webhook configuration.

## Setting Up Meta Webhooks

### 1. Create a Meta App

1. Go to [Meta for Developers](https://developers.facebook.com/)
2. Create a new app or use an existing one
3. Add the products you want to use (Pages, Instagram, WhatsApp)

### 2. Configure Webhook

1. In your Meta app dashboard, find the webhook section for the product you want to use
2. Add a new webhook with the following details:
   - Callback URL: Your server URL + `/webhook` (e.g., `https://your-domain.com/webhook`)
   - Verify Token: The same value as `WEBHOOK_VERIFY_TOKEN` in your `.env` file
   - Subscription Fields: Select the events you want to receive

### 3. Subscribe to Events

For each product (Pages, Instagram, WhatsApp), subscribe to the events you want to receive.

## Customizing Event Handlers

Edit the handler functions in `src/routes/webhook.js` to process the webhook events according to your application's needs:

- `handlePageEvent`: For Facebook Page events
- `handleInstagramEvent`: For Instagram events
- `handleWhatsAppEvent`: For WhatsApp events

## License

ISC
