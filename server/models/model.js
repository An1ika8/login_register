const mongoose = require('mongoose');

// User Schema
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});

// Story Schema
const storySchema = new mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    media: [{ type: String }], 
    location: { type: String },
    created_at: { type: Date, default: Date.now }
});

// Export both models
const User = mongoose.model('User', userSchema);
const Story = mongoose.model('Story', storySchema);

module.exports = { User, Story };
