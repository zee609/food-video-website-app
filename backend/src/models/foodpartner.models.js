const mongoose = require('mongoose')

const foodSchema = new mongoose.Schema(
    {
        Businessname: {
            type: String,
            required: true,
        },
        name: {
            type: String,
            required: true,
            trim: true
        }, // fixed from "nanme"
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        phonenumber: {
            type: String,
            required: true,
        },
        password: {
            type: String,
            required: true
        },
        address: {
            type: String
        },
    }, {
    timestamps: true
})

const foodPartnerModels = mongoose.model("foodpartner", foodSchema)
module.exports = foodPartnerModels;