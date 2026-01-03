const express = require('express');
const router = express.Router();
const User = require('../models/User');

// @route   POST /api/auth/sync
// @desc    Sync Google User with MongoDB (Create or Update)
// @access  Public (Protected by client-side token conceptually)
router.post('/sync', async (req, res) => {
    const { googleId, email, displayName, photoURL, provider } = req.body;

    if (!googleId || !email) {
        return res.status(400).json({ msg: 'Missing required user fields' });
    }

    try {
        let user = await User.findOne({ googleId });

        if (user) {
            // Update existing user
            user.displayName = displayName;
            user.photoURL = photoURL;
            user.lastLogin = Date.now();
            await user.save();
        } else {
            // Create new user
            user = new User({
                googleId,
                email,
                displayName,
                photoURL,
                provider: provider || 'google'
            });
            await user.save();
        }

        res.json(user);
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server Error' });
    }
});

module.exports = router;
