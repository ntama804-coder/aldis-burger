const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// App locals
app.locals.isLoggedIn = false;
app.locals.user = null;

// Middleware
app.use((req, res, next) => {
  res.locals.isLoggedIn = app.locals.isLoggedIn;
  res.locals.user = app.locals.user;
  next();
});

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Auth protection middlewares
const isLoggedIn = (req, res, next) => {
  if (app.locals.isLoggedIn) {
    next();
  } else {
    res.redirect('/login');
  }
};

const isAdmin = (req, res, next) => {
  if (app.locals.isLoggedIn && app.locals.user && app.locals.user.role === 'admin') {
    next();
  } else {
    res.redirect('/login');
  }
};

// Controllers
const authController = require('./controllers/authController');
const adminController = require('./controllers/adminController');
const customerController = require('./controllers/customerController');

app.get('/login', authController.getLogin);
app.post('/login', authController.postLogin);
app.get('/register', authController.getRegister);
app.post('/register', authController.postRegister);
app.get('/logout', authController.logout);

// Admin Routes
app.get('/admin', isAdmin, adminController.getDashboard);
app.get('/admin/menu/add', isAdmin, adminController.getAddMenu);
app.post('/admin/menu/add', isAdmin, adminController.postAddMenu);
app.get('/admin/menu/edit/:id', isAdmin, adminController.getEditMenu);
app.post('/admin/menu/edit/:id', isAdmin, adminController.postEditMenu);
app.post('/admin/menu/delete/:id', isAdmin, adminController.deleteMenu);
app.post('/admin/order/status/:id', isAdmin, adminController.updateOrderStatus);

// Customer Routes
app.get('/dashboard', isLoggedIn, customerController.getDashboard);

const homeRoutes = require('./routes/homeRoutes');
const menuRoutes = require('./routes/menuRoutes');
const orderRoutes = require('./routes/orderRoutes');
const checkoutRoutes = require('./routes/checkoutRoutes');

app.use('/', homeRoutes);
app.use('/menu', menuRoutes);
app.use('/order', orderRoutes);
app.use('/checkout', checkoutRoutes);

app.use((req, res) => {
  res.status(404).render('404', { title: '404 - Halaman Tidak Ditemukan' });
});

app.listen(PORT, () => {
  console.log(`🍔 Aldi's Burger server running at http://localhost:${PORT}`);
});