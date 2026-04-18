const express = require('express')
const router = express.Router();

const {urlGenerator, handleGetAnalytics} = require('../controller/url')

router.post('/', urlGenerator);
router.get('/analytics/:shortId',handleGetAnalytics)

module.exports = router;