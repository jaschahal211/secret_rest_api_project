import express from "express";
import axios from "axios";

const app = express();
const port = 3000;

// Use 'public' folder for static files
app.use(express.static("public"));

// Middleware to parse URL-encoded data
app.use(express.urlencoded({ extended: true }));

// Set EJS as the view engine
app.set("view engine", "ejs");

// Home route
app.get("/", async (req, res) => {
    try {
        const result = await axios.get("https://secrets-api.appbrewery.com/random");
        res.render("index", {
            secret: result.data.secret,
            user: result.data.user
        });
    } catch (error) {
        res.send(error.message);
    }
});

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
