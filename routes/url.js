const express = require("express");
const { handleGenerateNewShortURL, getURLfromShortId } = require("../controllers/url");
const router = express.Router();

router.post("/", handleGenerateNewShortURL);
router.get("/:shortId", getURLfromShortId);

module.exports = router;