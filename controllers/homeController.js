const { burgers, testimonials } = require('../data/menuData');

exports.getHome = (req, res) => {
  const featured = burgers.slice(0, 3);
  res.render('home', {
    title: "Aldi's Burger - Burger Smash Terbaik Jakarta",
    featured,
    testimonials
  });
};
