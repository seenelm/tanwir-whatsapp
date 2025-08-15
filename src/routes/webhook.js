const express = require('express');
const router = express.Router();

/**
 * GET /webhook
 * This endpoint is used by Meta to verify the webhook.
 * When you set up a webhook on Meta's developer portal, they will send a GET request
 * with a challenge that you need to echo back to verify ownership.
 */
router.get('/', (req, res) => {
  // Your verify token (should be stored in environment variables)
  const VERIFY_TOKEN = process.env.WEBHOOK_VERIFY_TOKEN;
  
  // Parse params from the webhook verification request
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  
  // Check if a token and mode were sent
  if (mode && token) {
    // Check the mode and token sent are correct
    if (mode === 'subscribe' && token === VERIFY_TOKEN) {
      // Respond with 200 OK and challenge token from the request
      console.log('WEBHOOK_VERIFIED');
      res.status(200).send(challenge);
    } else {
      // Responds with '403 Forbidden' if verify tokens do not match
      res.sendStatus(403);
    }
  } else {
    // Returns a '404 Not Found' if mode or token are missing
    res.sendStatus(404);
  }
});

/**
 * POST /webhook
 * This endpoint receives webhook events from Meta platforms.
 * The events could be from WhatsApp, Instagram, Facebook, etc.
 */
router.post('/', (req, res) => {
  const body = req.body;
  
  // Check if this is an event from a page subscription
  if (body.object) {
    // Handle different types of events based on the object type
    switch (body.object) {
      case 'page':
        // Handle Facebook Page webhook events
        handlePageEvent(body);
        break;
      case 'instagram':
        // Handle Instagram webhook events
        handleInstagramEvent(body);
        break;
      case 'whatsapp_business_account':
        // Handle WhatsApp webhook events
        handleWhatsAppEvent(body);
        break;
      default:
        // Unexpected event type
        console.log('Unhandled object type:', body.object);
    }
    
    // Return a '200 OK' response to acknowledge receipt of the event
    res.status(200).send('EVENT_RECEIVED');
  } else {
    // Return a '404 Not Found' if event is not recognized
    res.sendStatus(404);
  }
});

/**
 * Handle Facebook Page webhook events
 */
function handlePageEvent(body) {
  // Process each entry
  body.entry.forEach(entry => {
    // Get the webhook event
    const webhookEvent = entry.messaging[0];
    console.log('Facebook Page event:', webhookEvent);
    
    // Process based on the event type
    // Add your business logic here
  });
}

/**
 * Handle Instagram webhook events
 */
function handleInstagramEvent(body) {
  // Process each entry
  body.entry.forEach(entry => {
    console.log('Instagram event:', entry);
    
    // Process based on the event type
    // Add your business logic here
  });
}

/**
 * Handle WhatsApp webhook events
 */
function handleWhatsAppEvent(body) {
  // Process each entry
  body.entry.forEach(entry => {
    // Get the webhook event
    if (entry.changes && entry.changes.length > 0) {
      const change = entry.changes[0];
      console.log('WhatsApp event:', change);
      
      // Process based on the event type
      // Add your business logic here
    }
  });
}

module.exports = router;
