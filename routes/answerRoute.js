const express = require("express");

const { getAnswer, answer } = require("../controller/answerController");
// answer route
const router = express.Router();

router.post("/:questionid", answer);
router.get("/:questionid", getAnswer);

module.exports = router;
