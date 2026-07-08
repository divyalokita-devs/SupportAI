const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
    customer: {
        type: String,
        required: true
    },

    issue: {
        type: String,
        required: true
    },

    status: {
        type: String,
        default: "Open"
    },

    priority: {
        type: String,
        default: "Medium"
    },

    assignedTo: {
        type: String,
        default: "AI Bot"
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Ticket", ticketSchema);