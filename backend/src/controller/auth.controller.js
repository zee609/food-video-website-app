const { userModel } = require('../models/user.models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const foodPartnerModels = require('../models/foodpartner.models');

async function registerUser(req, res) {
    const { fullName, email, password } = req.body

    const isUserAlreadyExist = await userModel.findOne({ email })
    if (isUserAlreadyExist) {
        return res.status(400).json({ message: "already exist" })
    }

    const hashedpassword = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        fullName,
        email,
        password: hashedpassword
    })

    const token = jwt.sign({
        id: user._id,
    }, process.env.JWT_SCERET)
    res.cookie("token", token)

    res.status(200).json({
        message: "user register successfully",
        user: {
            _id: user._id,
            email: user.email,
            fullName: user.fullName
        }
    })
}


async function loginUser(req, res) {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email })
    if (!user) {
        return res.status(401).json({
            message: "invalid email and password"
        })
    }


    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
        return res.status(401).json({
            message: "invalid email and password"
        })
    }

    const token = await jwt.sign({
        id: user._id,
    }, process.env.JWT_SCERET)
    res.cookie("token", token)

    res.status(200).json({
        message: "user register successfully",
        user: {
            _id: user._id,
            email: user.email,
            fullName: user.fullName
        }
    })

}

function logOut(req, res) {
    res.clearCookie("token");
    res.status(200).json({ message: "logout successfully this app" })
};

async function foodPartnerRegistion(req, res) {
    const { Businessname, name, phonenumber, email, password, address } = req.body

    const isAccountAlreadyExist = await foodPartnerModels.findOne({ email })
    if (isAccountAlreadyExist) {
        return res.status(400).json({
            message: "Already foodPatner Account Exist"
        })
    }

    const hasdedPassword = await bcrypt.hash(password, 10)

    const foodpartner = await foodPartnerModels.create({
        name,
        email,
        password: hasdedPassword,
        Businessname,
        phonenumber,
        address
    })

    const token = jwt.sign({
        id: foodpartner.id,
    }, process.env.JWT_SCERET)
    res.cookie("token", token)
    res.status(201).json({
        message: "food partner register successfully",
        _id: foodpartner._id,
        Businessname: foodpartner.Businessname,
        name: foodpartner.name,
        phonenumber: foodpartner.phonenumber,
        address: foodpartner.address,
        email: foodpartner.email,
        password: foodpartner.password
    })

};

async function foodPartnerLogin(req, res) {
    const { email, password } = req.body;

    const foodPartner = await foodPartnerModels.findOne({ email })
    if (!foodPartner) {
        return res.status(401).json({
            message: "Invalid email and password  "
        })
    }
    const isPasswordValid = await bcrypt.compare(password, foodPartner.password)
    if (!isPasswordValid) {
        res.status(400).json({
            message: "Invalid email and password"
        })
    }
    const token = jwt.sign({
        id: foodPartner._id
    }, process.env.JWT_SCERET)

    res.cookie("token", token)
    res.status(201).json({
        message: "foodpartner successfully login",
        foodPartner: {
            _id: foodPartner._id,
            email: foodPartner.email,
            password: foodPartner.password
        }
    })
};

function foodPartnerLogOut(req, res) {
    res.clearCookie("token")
    res.status(201).json({
        message: "foodpartner successfully logOut ",

    });
}

module.exports = { registerUser, loginUser, logOut, foodPartnerRegistion, foodPartnerLogin, foodPartnerLogOut };