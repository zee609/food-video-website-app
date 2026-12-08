const express = require('express');
const authcontroller = require('../controller/auth.controller');

const route = express.Router();

route.post('/user/register', authcontroller.registerUser)
route.post('/user/login', authcontroller.loginUser)
route.get('/user/logout', authcontroller.logOut)

// food partner routes api
route.post('/food-Partner/register', authcontroller.foodPartnerRegistion);
route.post('/food-Partner/login', authcontroller.foodPartnerLogin);
route.get('/food-Partner/logout', authcontroller.foodPartnerLogOut);



module.exports = route