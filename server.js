const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// GET /api/topics?search=<query>&sort=name
app.get("/api/topics", (req, res) => {
    try {
        const searchQuery = req.query.search;
        const sortParam = req.query.sort;

        // Validate search query
        if (searchQuery !== undefined && typeof searchQuery !== "string") {
            return res.status(400).json({ error: "Invalid search query" });
        }

        // Load topics.json
        const filePath = path.join(__dirname, "topics.json");
        const rawData = fs.readFileSync(filePath, "utf-8");
        let topics = JSON.parse(rawData);

        // SEARCH FILTER
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            topics = topics.filter(t => t.name.toLowerCase().includes(q));
        }

        // SORT BY NAME (BONUS)
        if (sortParam === "name") {
            topics.sort((a, b) => a.name.localeCompare(b.name));
        }

        return res.status(200).json(topics);

    } catch (err) {
        return res.status(500).json({ 
            error: "Server error", 
            details: err.message 
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
