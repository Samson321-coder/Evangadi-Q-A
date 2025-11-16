require("dotenv").config();
const express = require("express");
const app = express();
const port = 5500;
const cors = require("cors");
app.use(cors());

//db connection
const dbConnection = require("./db/dbConfig");

// user route middleware file
const userRoutes = require("./routes/userRoute");

// question routes middleware
const questionsRoutes = require("./routes/questionRoute");

// question routes middleware
const answersRoutes = require("./routes/answerRoute");

// authentication middleware file
const authMiddleware = require("./middleware/authMiddleware");

//json middleware to extract json data
app.use(express.json());

// user route middleware
app.use("/api/users", userRoutes);

// question route middleware
app.use("/api/questions", authMiddleware, questionsRoutes);

// answer route middleware
app.use("/api/answers", authMiddleware, answersRoutes);

async function start() {
  try {
    const result = await dbConnection.execute("select 'test' ");
    await app.listen(port);
    console.log("database connection established");
    console.log(`listening on ${port}`);
  } catch (error) {
    console.log(error.message);
  }
}
start();
