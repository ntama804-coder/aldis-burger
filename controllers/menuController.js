const { burgers } = require('../data/menuData');

exports.getMenu = (req, res) => {
  const { category } = req.query;
  let filtered = burgers;
  if (category && category !== 'all') {
    filtered = burgers.filter(b => b.category.toLowerCase() === category.toLowerCase());
  }
  const categories = ['all', ...new Set(burgers.map(b => b.category))];
  res.render('menu', {
    title: "Menu - Aldi's Burger",
    burgers: filtered,
    categories,
    activeCategory: category || 'all'
  });
};
