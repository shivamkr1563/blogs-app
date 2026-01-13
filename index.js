const express = require("express");
const app = express();

require("dotenv").config();

const PORT = process.env.PORT || 4000;

//middleware to parse json request body
app.use(express.json());

//connect db 
const dbConnect = require("./config/db");
dbConnect();

//connect routes
const blogRoutes = require("./routes/blogRoutes");

app.use("/api/v1",blogRoutes);

app.get('/', (req,res) => {
    res.send(`<h1>This is homepage....</h1>`)
})

app.listen(PORT, () => {
    console.log(`Server started successfully at ${PORT}`);
    
});


