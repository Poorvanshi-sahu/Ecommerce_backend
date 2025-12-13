const mongoose = require("mongoose");

const connectDatabase = async (url) => {
    await mongoose.connect(url);
}

module.exports = { connectDatabase };