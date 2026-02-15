import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || 'secret123', {
        expiresIn: '30d',
    });
};

// @desc    Register a new user
// @route   POST /api/auth/signup
router.post('/signup', async (req, res) => {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
        name,
        email,
        password,
    });

    if (user) {
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id),
        });
    } else {
        res.status(400).json({ message: 'Invalid user data' });
    }
});

// @desc    Auth user & get token
// @route   POST /api/auth/login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id),
        });
    } else {
        res.status(401).json({ message: 'Invalid email or password' });
    }
});

// @desc    Auth with Firebase (Google/Phone) & get token
// @route   POST /api/auth/firebase-sync
router.post('/firebase-sync', async (req, res) => {
    const { firebaseUid, email, name, phoneNumber, photoURL, googleId } = req.body;

    console.log('Firebase Sync Request:', { firebaseUid, email, phoneNumber });

    try {
        if (!firebaseUid) {
            return res.status(400).json({ message: 'Firebase UID is required' });
        }

        // Find user by firebaseUid, or email, or phoneNumber
        let user = await User.findOne({
            $or: [
                { firebaseUid },
                { email: email || 'never-match-this-random-string-123' },
                { phoneNumber: phoneNumber || 'never-match-this-random-string-123' }
            ]
        });

        if (user) {
            console.log('Linking to existing user:', user._id);
            // Update existing user with firebase info if missing
            if (!user.firebaseUid) user.firebaseUid = firebaseUid;
            if (googleId && !user.googleId) user.googleId = googleId;
            if (phoneNumber && !user.phoneNumber) user.phoneNumber = phoneNumber;
            if (photoURL && !user.photoURL) user.photoURL = photoURL;
            await user.save();
        } else {
            console.log('Creating new firebase user');
            // Create new user
            user = await User.create({
                name: name || (phoneNumber ? `User ${phoneNumber.slice(-4)}` : 'New User'),
                email: email || `${firebaseUid}@templefind.com`, // Fallback for phone users
                firebaseUid,
                googleId,
                phoneNumber,
                photoURL,
                // No password for social/phone users
            });
        }

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id),
        });
    } catch (err) {
        console.error('Firebase Sync Error Full Stack:', err);
        if (err.name === 'ValidationError') {
            return res.status(400).json({ message: 'Validation Error: ' + err.message });
        }
        if (err.code === 11000) {
            const field = Object.keys(err.keyPattern)[0];
            return res.status(400).json({ message: `An account with this ${field} already exists.` });
        }
        res.status(500).json({ message: 'Error syncing with authentication service' });
    }
});

export default router;
