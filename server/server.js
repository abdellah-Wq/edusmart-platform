const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("EduSmart API is running 🚀");
});

app.post("/ai/check", (req, res) => {
    const { answer } = req.body;

    if (answer && answer.toLowerCase().includes("hello")) {
        return res.json({
            score: 100,
            feedback: "Excellent answer!"
        });
    }

    res.json({
        score: 50,
        feedback: "Try again"
    });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
