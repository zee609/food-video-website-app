const mongoose = require('mongoose');

function connectDB() {
    mongoose.connect(process.env.MONGO_URL)
        .then(() => {
            console.log("connect MongoDb");
        })
        .catch((err) => {
            console.log("error connect", err);

        })
}

module.exports = connectDB