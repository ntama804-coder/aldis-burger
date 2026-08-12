const { burgers } = require('../data/menuData');
const orders = require('../data/orderData');

exports.getDashboard = (req, res) => {
  res.render('admin/dashboard', {
    title: 'Admin Dashboard - Aldi\'s Burger',
    burgers,
    orders
  });
};

exports.getAddMenu = (req, res) => {
  res.render('admin/menu-form', {
    title: 'Tambah Menu - Aldi\'s Burger',
    burger: {},
    isEdit: false
  });
};

exports.postAddMenu = (req, res) => {
  const { name, price, description, category, tag, image, calories } = req.body;
  const newId = burgers.length > 0 ? Math.max(...burgers.map(b => b.id)) + 1 : 1;
  burgers.push({ id: newId, name, price: parseInt(price), description, category, tag, image, calories: parseInt(calories) });
  res.redirect('/admin');
};

exports.getEditMenu = (req, res) => {
  const { id } = req.params;
  const burger = burgers.find(b => b.id === parseInt(id));
  if (!burger) return res.redirect('/admin');
  res.render('admin/menu-form', { title: 'Edit Menu - Aldi\'s Burger', burger, isEdit: true });
};

exports.postEditMenu = (req, res) => {
  const { id } = req.params;
  const { name, price, description, category, tag, image, calories } = req.body;
  const index = burgers.findIndex(b => b.id === parseInt(id));
  if (index !== -1) {
    burgers[index] = { ...burgers[index], name, price: parseInt(price), description, category, tag, image, calories: parseInt(calories) };
  }
  res.redirect('/admin');
};

exports.deleteMenu = (req, res) => {
  const { id } = req.params;
  const index = burgers.findIndex(b => b.id === parseInt(id));
  if (index !== -1) { burgers.splice(index, 1); }
  res.redirect('/admin');
};

exports.updateOrderStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const order = orders.find(o => o.orderId === id);
  if (order) { order.status = status; }
  res.redirect('/admin');
};