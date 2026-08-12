const { burgers } = require('../data/menuData');
const orders = require('../data/orderData');
const authController = require('./authController');

exports.getOrder = (req, res) => {
  // Get latest customers and user data from authController.users
  let customers = [];
  let userData = null;
  
  if (req.app && req.app.locals && req.app.locals.user) {
    const username = req.app.locals.user.username;
    const user = authController.users && authController.users.find(u => u.username === username);
    if (user) {
      customers = user.customers || [];
      userData = user; // Pass the fresh user object with latest customers
    }
  }
  
  res.render('order', {
    title: "Order - Aldi's Burger",
    burgers,
    customers,
    user: userData // Pass fresh user object
  });
};

exports.postOrder = (req, res) => {
  const { name, phone, address, items, notes } = req.body;
  const orderId = 'AB' + Date.now().toString().slice(-6);
  const parsedItems = JSON.parse(items || '[]');
  
  // Hitung total harga
  let total = 0;
  parsedItems.forEach(item => {
    total += item.price * item.qty;
  });
  
  // Simpan pesanan ke "database"
  const newOrder = {
    orderId,
    username: (req.app && req.app.locals && req.app.locals.user) ? req.app.locals.user.username : null,
    name,
    phone,
    address,
    items: parsedItems,
    notes,
    total,
    status: 'Pending',
    createdAt: new Date()
  };
  orders.push(newOrder);

  // Jika pengguna sedang login, simpan data pemesan ke profil pengguna
  if (req.app && req.app.locals && req.app.locals.user) {
    const username = req.app.locals.user.username;
    const user = authController.users && authController.users.find(u => u.username === username);
    if (user) {
      user.address = address;
      req.app.locals.user.address = address;
      
      // Simpan/update customer data
      if (!user.customers) user.customers = [];
      
      // Cek apakah customer sudah ada
      const existingCustomer = user.customers.find(c => c.phone === phone);
      if (!existingCustomer) {
        // Tambah customer baru
        user.customers.push({ name, phone, address, id: Date.now() });
        req.app.locals.user.customers = user.customers;
      }
    }
  }

  res.render('order-success', {
    title: "Pesanan Berhasil - Aldi's Burger",
    orderId,
    name,
    phone,
    address,
    notes,
    total
  });
};
