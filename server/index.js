const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const { User, Story } = require('./models/model');

const app = express();
app.use(express.json());
app.use(cors());

// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/account", {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.error("MongoDB connection error:", err));

// Multer storage configuration
const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, './uploads/');  // folder where files will be stored
    },
    filename: function(req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        // Save file with original extension
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

// File filter to allow only images/videos
const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|mp4|mov|avi|mkv/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (extname && mimetype) {
        cb(null, true);
    } else {
        cb(new Error('Only image and video files are allowed!'), false);
    }
};

const upload = multer({ storage, fileFilter });

// Routes

// Register
app.post('/register', (req, res) => {
    User.create(req.body)
        .then(user => res.status(201).json({ message: "Registration successful", user }))
        .catch(err => {
            console.error('Registration error:', err);
            res.status(400).json({ error: err.message });
        });
});

// Login
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    User.findOne({ email: email, password: password })
        .then(user => {
            if (user) {
                res.status(200).json({ success: true, message: "Login successful", user });
            } else {
                res.status(401).json({ success: false, message: "Invalid email or password" });
            }
        })
        .catch(err => {
            console.error('Login error:', err);
            res.status(500).json({ error: err.message });
        });
});

// Create story with media upload (use multer middleware)
app.post('/stories', upload.array('media', 10), (req, res) => {
    const { user_id, title, description, location } = req.body;

    if (!mongoose.Types.ObjectId.isValid(user_id)) {
        return res.status(400).json({ error: "Invalid user_id" });
    }

    const mediaFiles = req.files.map(file => file.filename);

    const newStory = new Story({
        user_id,
        title,
        description,
        media: mediaFiles,
        location
    });

    newStory.save()
        .then(story => res.status(201).json({ message: "Story created successfully", story }))
        .catch(err => {
            console.error('Story creation error:', err);
            res.status(400).json({ error: err.message });
        });
});

// Get all stories
app.get('/stories', (req, res) => {
    Story.find()
        .populate('user_id', 'name email')
        .then(stories => res.status(200).json(stories))
        .catch(err => {
            console.error('Fetching stories error:', err);
            res.status(500).json({ error: err.message });
        });
});

// Get stories by user
app.get('/stories/:user_id', (req, res) => {
    const userId = req.params.user_id;
    Story.find({ user_id: userId })
        .then(stories => res.status(200).json(stories))
        .catch(err => {
            console.error('Fetching user stories error:', err);
            res.status(500).json({ error: err.message });
        });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
