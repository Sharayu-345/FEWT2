const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: Date, required: true },
    category: { 
        type: String, 
        required: true,
        enum: ['Birthday', 'Anniversary', 'Professional Events', 'Celebration']
    },
    imageUrl: { type: String }, // Path to the uploaded image
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // Admin who created it
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);
