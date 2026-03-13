const express = require("express");

const bugRoutes = require("./routes/bugs");

const app = express();

app.use(express.json());
app.use(express.static('public'));

app.get("/", (req, res) => {
    res.send("Bug Tracker API Running");
});

app.use("/bugs", bugRoutes);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});