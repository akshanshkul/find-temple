import mongoose from 'mongoose';

const joinRequestSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    name: String, // Cached for quick view
    age: Number,
    healthConditions: String, // Sugar, BP, etc.
    description: String,
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const eventSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    type: {
        type: String,
        required: true,
        enum: ['Kirtan', 'Yatra', 'Bhandara'],
    },
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    date: {
        type: String,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    venue: String,
    hosts: [String],
    category: String,
    instruments: [String],
    departurePoint: String,
    destination: String,
    yatraRoute: String,
    targetCapacity: Number,

    // Participation Logic
    joinedUsers: [{ // Used primarily for Bhandara direct joins
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    }],
    joinRequests: [joinRequestSchema], // Used for Yatra and Kirtan approval flow

    isApproved: {
        type: Boolean,
        default: false,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const Event = mongoose.model('Event', eventSchema);
export default Event;
