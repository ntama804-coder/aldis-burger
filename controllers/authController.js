// Simulasi database user sederhana
const users = [
  { username: 'admin', password: 'burger123', address: '', role: 'admin', customers: [] }
];

exports.getLogin = (req, res) => {
  if (res.locals.isLoggedIn) {
    // Redirect ke dashboard sesuai role
    if (res.locals.user && res.locals.user.role === 'admin') {
      return res.redirect('/admin');
    } else {
      return res.redirect('/');
    }
  }
  const success = req.query.registered ? 'Akun berhasil dibuat. Silakan login.' : null;
  res.render('login', { title: "Login - Aldi's Burger", success });
};

exports.postLogin = (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    req.app.locals.isLoggedIn = true;
    req.app.locals.user = { 
      username: user.username, 
      address: user.address || '', 
      role: user.role,
      customers: user.customers || []
    };
    // Redirect ke dashboard sesuai role
    if (user.role === 'admin') {
      res.redirect('/admin');
    } else {
      res.redirect('/');
    }
  } else {
    res.render('login', { title: "Login - Aldi's Burger", error: 'Username atau password salah!' });
  }
};

exports.getRegister = (req, res) => {
  if (res.locals.isLoggedIn) {
    // Redirect ke dashboard sesuai role
    if (res.locals.user && res.locals.user.role === 'admin') {
      return res.redirect('/admin');
    } else {
      return res.redirect('/');
    }
  }
  res.render('register', { title: "Daftar - Aldi's Burger" });
};

exports.postRegister = (req, res) => {
  const { username, password } = req.body;
  if (users.find(u => u.username === username)) {
    return res.render('register', { title: "Daftar - Aldi's Burger", error: 'Username sudah digunakan!' });
  }
  const newUser = { username, password, address: '', role: 'user' };
  users.push(newUser);
  // Jangan otomatis login; arahkan pengguna ke halaman login
  res.redirect('/login?registered=1');
};

exports.logout = (req, res) => {
  req.app.locals.isLoggedIn = false;
  req.app.locals.user = null;
  res.redirect('/login');
};

// Expose users array so other controllers can update user data (e.g., save address)
exports.users = users;