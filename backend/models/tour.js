const mongoose = require("mongoose");

const tourSchema = new mongoose.Schema({
    name: { type: String, required: true },
    country: { type: String, required: true },
    priceUSD: { type: Number, required: true, min: 0 },
    durationDays: { type: Number, required: true, min: 1 },
    difficulty: { type: String, enum: ["easy", "moderate", "hard"], default: "easy" }
});

module.exports = mongoose.model("Tour", tourSchema, "tour");

