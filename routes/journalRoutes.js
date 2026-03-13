const express = require("express");
const router = express.Router();

let journals = [];

// Create journal entry
router.post("/", (req, res) => {
  const { userId, ambience, text } = req.body;

  const entry = {
    id: journals.length + 1,
    userId,
    ambience,
    text
  };

  journals.push(entry);

  res.json({
    message: "Journal saved",
    entry
  });
});

// Get entries
router.get("/:userId", (req, res) => {
  const userEntries = journals.filter(
    j => j.userId === req.params.userId
  );

  res.json(userEntries);
});

// Emotion analysis
router.post("/analyze", (req, res) => {
  const { text } = req.body;

  let emotion = "calm";

  if (text.includes("happy")) emotion = "happy";
  if (text.includes("sad")) emotion = "sad";

  res.json({
    emotion: emotion,
    keywords: ["nature", "peace"],
    summary: "User expressed emotions during journaling"
  });
});

// Insights
router.get("/insights/:userId", (req, res) => {

  const userEntries = journals.filter(
    j => j.userId === req.params.userId
  );

  res.json({
    totalEntries: userEntries.length,
    topEmotion: "calm",
    mostUsedAmbience: "forest",
    recentKeywords: ["nature", "rain"]
  });

});

module.exports = router;