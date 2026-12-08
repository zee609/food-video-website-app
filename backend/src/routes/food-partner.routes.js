const express = require('express');
const foodPartnerController = require('../controller/foodpartner.controller.js');

const router = express.Router();

// get api/food/food-partner
router.get('/food-partner/:id', foodPartnerController.getFoodPartnerById)

module.exports = router;