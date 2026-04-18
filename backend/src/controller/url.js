
const URL = require("../model/url")
const shortid = require('shortid');

async function urlGenerator(req, res){
    const body = req.body;
    console.log("Short URL request received:", body);
    if(!body.url){
        return res
            .status(400) 
            .json({error : "URL is required"})
    }
    const shortId = shortid.generate();
    try {
        const createdUrl = await URL.create({
            shortId,
            redirectURL: body.url,
            visitHistory: [],
        });
        console.log("Short URL saved to MongoDB:", {
            id: createdUrl._id,
            shortId: createdUrl.shortId,
            redirectURL: createdUrl.redirectURL
        });
        return res.json({ id: shortId });
    } catch (err) {
        console.error("Short URL creation failed:", err);
        return res.status(500).json({ error: "Failed to create short URL" });
    }
}

async function handleGetAnalytics(req, res) {
    const shortId = req.params.shortId;
    try {
        const result = await URL.findOne({ shortId });

        if (!result) {
            return res.status(404).json({ error: "Short URL not found" });
        }

        return res.json({
            totalClicks: result.visitHistory.length,
            analytics: result.visitHistory,
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Failed to load analytics" });
    }
}

module.exports={
    urlGenerator,
    handleGetAnalytics
}
