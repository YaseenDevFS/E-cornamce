// server.js أو routes/checkout.js
import express from 'express';
import Stripe from 'stripe';
const stripe = new Stripe('sk_test_51RtWTbADxpa3cxJf2NMKMRxPK1eiUAiE2vbF0pzIsfOAulbrVU961tlmnUFh9N3f8vz4B9ruHnIQJZ5EMhiUSQiL00XyFSvoWp', { apiVersion: '2022-11-15' }); // المفتاح السري
const router = express.Router();

router.post('/create-checkout-session', async (req, res) => {
  const { cartItems } = req.body;

  const line_items = cartItems.map(item => ({
    price_data: {
      currency: 'usd',
      product_data: {
        name: item.name,
      },
      unit_amount: item.price * 100, // لأن Stripe بيحسب بالسنت
    },
    quantity: item.quantity,
  }));

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items,
      success_url: 'http://localhost:5000/success',
      cancel_url: 'http://localhost:5000/cancel',
    });

    res.json({ id: session.id });
  } catch (err) {
    res.status(500).json({ error: 'Error creating session' });
  }
});


export default router;