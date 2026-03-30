const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const codeRoutes = require("./routes/codeRoutes");
const authRoutes = require("./routes/authRoutes");
const problemRoutes = require("./routes/problemRoutes");
const testRoutes = require("./routes/testRoutes");



const app = express();



mongoose.connect("mongodb://127.0.0.1:27017/coding_test")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));





app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/code", codeRoutes);
app.use("/api/problems", problemRoutes);
app.use("/api/test", testRoutes);



app.listen(3001, () => {
    console.log("Server running on port 3001");
});