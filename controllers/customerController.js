const orders = require('../data/orderData');

exports.getDashboard = (req, res) => {
  const username = req.app.locals.user.username;
  // Tampilkan pesanan yang milik pengguna ini
  const userOrders = orders.filter(order => order.username === username);
  
  res.render('customer/dashboard', {
    title: 'Dashboard Pengguna - Aldi\'s Burger',
    user: req.app.locals.user,
    userOrders
  });
};
