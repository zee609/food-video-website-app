const express = require('express');
const foodController = require('../controller/food.controller');
const authMiddleware = require('../middleware/auth.middleware');

const router = express.Router();

const multer = require('multer');

const upload = multer({
    storage: multer.memoryStorage()
})


//food partner api
router.post('/', authMiddleware.authfoodPartnerMiddleware, upload.single("video"), foodController.foodCreate);


//user api
router.get('/', foodController.getFoodItem)

module.exports = router;