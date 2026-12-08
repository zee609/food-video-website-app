const mongoose = require('mongoose')

const foodItemSchema = new mongoose.Schema({
    name: {
        type: String,
    },
    video: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    foodPartner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "foodpartner"
    }
})

const foodModel = mongoose.model("food", foodItemSchema)
module.exports = foodModel;
