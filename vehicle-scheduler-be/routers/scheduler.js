const express = require("express");
const router = express.Router();
const { scheduleTasks } = require("../services/schedulerService");

router.get("/", async (req, res) => {
    try {
        const result = await scheduleTasks();
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;