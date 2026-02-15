import express from 'express';
import Event from '../models/Event.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

// ... existing GET routes (Fetch All, Fetch by Type, My Events) ...

router.get('/', async (req, res) => {
    try {
        const events = await Event.find({ isApproved: true });
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/type/:type', async (req, res) => {
    try {
        const events = await Event.find({ type: req.params.type, isApproved: true });
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Fetch events joined or requested by user
// @route   GET /api/events/joined
router.get('/joined', protect, async (req, res) => {
    try {
        const events = await Event.find({
            $or: [
                { joinedUsers: req.user._id },
                { "joinRequests.user": req.user._id }
            ]
        });
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/myevents', protect, async (req, res) => {
    try {
        const events = await Event.find({ user: req.user._id });
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/events/:id
router.get('/:id', async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ message: 'Event not found' });
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/', protect, async (req, res) => {
    const {
        type, title, description, date, location, venue, hosts,
        category, instruments, departurePoint, destination, yatraRoute, targetCapacity
    } = req.body;
    try {
        const event = new Event({
            user: req.user._id,
            type, title, description, date, location, venue, hosts,
            category, instruments, departurePoint, destination, yatraRoute, targetCapacity,
            isApproved: false,
        });
        const createdEvent = await event.save();
        res.status(201).json(createdEvent);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   PUT /api/events/:id
router.put('/:id', protect, async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        // Check if user is the owner
        if (event.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const updatedEvent = await Event.findByIdAndUpdate(
            req.params.id,
            { ...req.body },
            { new: true }
        );

        res.json(updatedEvent);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// @route   PUT /api/events/:id/request/:requestId
router.put('/:id/request/:requestId', protect, async (req, res) => {
    try {
        const { status } = req.body; // 'approved' or 'rejected'
        const event = await Event.findById(req.params.id);

        if (!event) return res.status(404).json({ message: 'Event not found' });
        if (event.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        const request = event.joinRequests.id(req.params.requestId);
        if (!request) return res.status(404).json({ message: 'Request not found' });

        request.status = status;
        await event.save();

        res.json({ message: `Request ${status}`, event });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/events/:id/join
router.post('/:id/join', protect, async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ message: 'Event not found' });

        if (event.type === 'Bhandara') {
            // Direct join
            if (event.joinedUsers.map(id => id.toString()).includes(req.user._id.toString())) {
                return res.status(400).json({ message: 'Already joined' });
            }
            event.joinedUsers.push(req.user._id);
        } else {
            // Yatra or Kirtan - Needs details
            const { age, healthConditions, description } = req.body;

            // Check if already requested
            const alreadyRequested = event.joinRequests.find(r => r.user.toString() === req.user._id.toString());
            if (alreadyRequested) {
                return res.status(400).json({ message: 'Join request already sent' });
            }

            event.joinRequests.push({
                user: req.user._id,
                name: req.user.name,
                age,
                healthConditions,
                description,
                status: 'pending'
            });
        }

        await event.save();
        res.status(200).json({ message: 'Success', event });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
