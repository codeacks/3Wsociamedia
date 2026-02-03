const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    username: {
        type: String,
        required: true
    },
    text: {
        type: String,
        required: function () {
            return !this.imageUrl;
        }
    },
    imageUrl: {
        type: String,
        required: function () {
            return !this.text;
        }
    },
    likes: [String],
    sharesCount: {
        type: Number,
        default: 0
    },
    comments: [
        {
            username: String,
            text: String,
            createdAt: {
                type: Date,
                default: Date.now
            }
        }
    ],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Post', postSchema);
