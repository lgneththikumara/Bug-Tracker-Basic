let bugs = require("../models/bug");

// Get all bugs
exports.getBugs = (req, res) => {
    res.json(bugs);
};

// Add bug
exports.addBug = (req, res) => {
    const { title, description } = req.body;

    const newBug = {
        id: bugs.length + 1,
        title: title,
        description: description,
        status: "Open",
        createdAt: new Date()
    };

    bugs.push(newBug);

    res.json(newBug);
};

// Update bug
exports.updateBug = (req, res) => {
    const id = parseInt(req.params.id);
    const { status } = req.body;

    const bug = bugs.find(b => b.id === id);

    if (!bug) {
        return res.status(404).json({ message: "Bug not found" });
    }

    bug.status = status;

    res.json(bug);
};

// Delete bug
exports.deleteBug = (req, res) => {
    const id = parseInt(req.params.id);

    bugs = bugs.filter(b => b.id !== id);

    res.json({ message: "Bug deleted" });
};