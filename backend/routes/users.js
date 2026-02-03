const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Post = require('../models/Post');
const auth = require('../middleware/auth');

// Get user profile by username
router.get('/:username', async (req, res) => {
    try {
        const user = await User.findOne({ username: req.params.username }).select('-password');
        if (!user) return res.status(404).json({ message: 'User not found' });

        // Fetch posts by this user from the posts database
        const posts = await Post.find({ username: req.params.username }).sort({ createdAt: -1 });

        res.json({ user, posts });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Follow/Unfollow user
router.post('/:username/follow', auth, async (req, res) => {
    try {
        if (req.user.username === req.params.username) {
            return res.status(400).json({ message: 'You cannot follow yourself' });
        }

        const userToFollow = await User.findOne({ username: req.params.username });
        const currentUser = await User.findOne({ username: req.user.username });

        if (!userToFollow || !currentUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        const isFollowing = currentUser.following.includes(req.params.username);

        if (isFollowing) {
            // Unfollow
            currentUser.following = currentUser.following.filter(u => u !== req.params.username);
            userToFollow.followers = userToFollow.followers.filter(u => u !== req.user.username);
        } else {
            // Follow
            currentUser.following.push(req.params.username);
            userToFollow.followers.push(req.user.username);
        }

        await currentUser.save();
        await userToFollow.save();

        res.json({
            message: isFollowing ? 'Unfollowed successfully' : 'Followed successfully',
            isFollowing: !isFollowing,
            followersCount: userToFollow.followers.length
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
