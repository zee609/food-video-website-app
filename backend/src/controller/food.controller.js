const foodModel = require('../models/food.models');
const storageService = require('../services/storage.service');
const { v4: uuid } = require('uuid');

async function foodCreate(req, res) {
    try {
        console.log(req.foodPartner);
        console.log(req.body);
        console.log(req.file);

        const fileUploadResult = await storageService.uploadfile(
            req.file.buffer, uuid()
        );

        const foodItem = await foodModel.create({
            name: req.body.name,
            description: req.body.description,
            video: fileUploadResult.url,
            foodPartner: req.foodPartner._id

        })

        return res.status(201).json({
            message: "food item create",
            food: foodItem,
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

async function getFoodItem(req, res) {
    const foodItems = await foodModel.find({}).populate('foodPartner', 'Businessname name address')
    res.status(200).json({
        message: "food item fatching successfully",
        foodItems
    }
    )
}

module.exports = { foodCreate, getFoodItem };