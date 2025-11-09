const axios = require('axios');
const crypto = require('crypto');

// Note: This is a template. Replace provider URLs & logic with real API per their docs.
exports.createOrder = async (req, res) => {
  const { orderId, amount, method } = req.body;
  try {
    if (method === 'qris') {
      // Example pseudo-call to QRIS provider
      const payload = { merchant_ref: orderId, amount };
      const resp = { data: { qr_image: null, qr_payload: 'sample-qr-payload' } }; // placeholder
      return res.json({ orderId, qr: resp.data.qr_image || resp.data.qr_payload });
    } else if (method === 'payletter') {
      const resp = { data: { checkout_url: 'https://payletter.example/checkout/abcd' } }; // placeholder
      return res.json({ orderId, checkoutUrl: resp.data.checkout_url });
    } else {
      return res.status(400).json({ error: 'unknown method' });
    }
  } catch (err) {
    console.error(err.message || err);
    return res.status(500).json({ error: 'payment provider error' });
  }
};

exports.handleWebhook = async (req, res) => {
  const signature = req.headers['x-provider-signature'] || req.headers['x-midtrans-signature'] || '';
  const body = JSON.stringify(req.body || {});
  const expected = crypto.createHmac('sha256', process.env.WEBHOOK_SECRET || '').update(body).digest('hex');
  if (signature && signature !== expected) {
    return res.status(400).send('invalid signature');
  }
  const { merchant_ref, status } = req.body;
  // TODO: update order status in DB
  console.log('webhook received', merchant_ref, status);
  res.status(200).send('ok');
};
