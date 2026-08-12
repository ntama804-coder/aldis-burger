const orders = require('../data/orderData');

exports.getCheckout = (req, res) => {
  // Get current order from session or query params
  // For now, we'll pass mock orders data
  const checkoutOrders = [
    {
      name: 'Sushi Hiro Broyn',
      category: 'Japanese Food',
      price: 15000,
      qty: 1
    },
    {
      name: 'Bistecca Fiorentina',
      category: 'Italian Food',
      price: 40000,
      qty: 1
    }
  ];

  res.render('checkout', {
    title: "Checkout - Aldi's Burger",
    orders: checkoutOrders
  });
};

exports.postCheckout = (req, res) => {
  const { paymentMethod, cardNumber, cardholderName, expiryDate, cvv } = req.body;

  // Validate payment info
  if (paymentMethod === 'card') {
    if (!cardNumber || !cardholderName || !expiryDate || !cvv) {
      return res.status(400).json({ error: 'Semua field kartu kredit harus diisi' });
    }
  }

  // Process payment here (integrate with payment gateway)
  // For now, just redirect to success page

  res.json({
    success: true,
    message: 'Payment processed successfully',
    redirectUrl: '/order/review'
  });
};
