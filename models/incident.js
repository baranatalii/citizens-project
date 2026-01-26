const mongoose = require("mongoose");

const incidentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: {
      type: String,
      enum: ["Emergency", "Traffic", "Utility"],
      required: true,
    },
    address: { type: String }, // New field for the street name
    lng: { type: Number, required: true },
    lat: { type: Number, required: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Incident", incidentSchema);
