const mongoose = require("mongoose")

const blackListSchema = new mongoose.Schema({
    token: {
        type: String,
        required: true
    }
}, { timestamps: true })

const tokenBlackListModel = mongoose.model("blackList", blackListSchema)

module.exports = tokenBlackListModel
