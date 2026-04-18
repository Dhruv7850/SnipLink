const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const serverConfig = require("./config/serverConfig");
const router = require("./routes/urlRoute");
const { connectToMongoDB } = require("./config/dbConnect");
const URL = require("./model/url");
const userRoute = require("./routes/user")



const app = express();

app.use(
  cors({
    origin: ["http://localhost:8080", "http://127.0.0.1:8080"],
    methods: ["GET", "POST", "OPTIONS"],
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());
app.use("/url", router);
app.use("/user", userRoute)

/** Paths with one segment that are not short IDs (API lives under /url). */
const RESERVED_SHORT_IDS = new Set(["url"]);

app.get("/:shortId", async (req, res, next) => {
  const { shortId } = req.params;
  if (RESERVED_SHORT_IDS.has(shortId)) {
    return next();
  }
  try {
    const entry = await URL.findOneAndUpdate(
      { shortId },
      { $push: { visitHistory: { timestamp: Date.now() } } },
      { new: true }
    );
    if (!entry) {
      return res.status(404).send("Short URL not found");
    }
    return res.redirect(entry.redirectURL);
  } catch (err) {
    console.error(err);
    return res.status(500).send("Server error");
  }
});

app.use((req, res) => {
  res.status(404).send("Not found");
});

async function start() {
  try {
    await connectToMongoDB(serverConfig.MONGODB_URL);
    console.log("MongoDB connected");
    app.listen(serverConfig.PORT, () => {
      console.log(`Server started at port ${serverConfig.PORT}`);
    });
  } catch (err) {
    console.error("MongoDB connection failed:", err);
    process.exit(1);
  }
}

start();
