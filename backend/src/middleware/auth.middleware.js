const foodPartnerModels = require('../models/foodpartner.models');
const userModel = require('../models/user.models');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || process.env.JWT_SCERET;

async function authfoodPartnerMiddleware(req, res, next) {
    const token = req.cookies?.token;

    if (!token) {
        return res.status(401).json({
            message: 'login first',
        });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);

        const foodPartner = await foodPartnerModels.findById(decoded.id);
        if (!foodPartner) {
            return res.status(401).json({
                message: 'Food partner not found',
            });
        }

        req.foodPartner = foodPartner;
        next();
    } catch (error) {
        return res.status(401).json({
            message: 'Invalid token',
        });
    }
}

async function authUserMiddleware(req, res, next) {
    const token = req.cookies?.token;

    if (!token) {
        return res.status(401).json({
            message: 'login first',
        });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);

        const user = await userModel.findById(decoded.id);
        if (!user) {
            return res.status(401).json({
                message: 'User not found',
            });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({
            message: 'Invalid token',
        });
    }
}

module.exports = { authfoodPartnerMiddleware, authUserMiddleware };