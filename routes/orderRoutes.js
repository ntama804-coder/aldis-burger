const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

router.get('/', orderController.getOrder);
router.post('/place', orderController.postOrder);

module.exports = router;
