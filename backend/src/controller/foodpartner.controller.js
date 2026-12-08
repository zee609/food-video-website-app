const mongoose = require('mongoose');
const foodPartnerModel = require('../models/foodpartner.models');
const foodModel = require('../models/food.models');

async function getFoodPartnerById(req, res) {
    try {
        const foodPartnerId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(foodPartnerId)) {
            return res.status(400).json({ message: 'Invalid food partner ID' });
        }

        const foodPartner = await foodPartnerModel
            .findById(foodPartnerId)
            .select('Businessname name address')
            .lean();
        if (!foodPartner) {
            return res.status(404).json({ message: 'Food partner not found' });
        }

        const foodItems = await foodModel
            .find({
                $or: [
                    { foodPartner: foodPartnerId },
                    { foodpartner: foodPartnerId },
                ],
            })
            .lean();

        return res.status(200).json({
            message: 'Food partner retrieved successfully',
            foodPartner: {
                ...foodPartner,
                foodItems,
            },
        });
    } catch (error) {
        console.error('Error in getFoodPartnerById:', error);
        return res.status(500).json({ message: 'Server error' });
    }
}

module.exports = { getFoodPartnerById };