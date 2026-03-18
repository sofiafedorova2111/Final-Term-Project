const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const toursRouter = require("./routes/tours");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use("/tours", toursRouter);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
