const dbConnection = require("../db/dbConfig");
const { StatusCodes } = require("http-status-codes");

// Post answer for questions
async function answer(req, res) {
  const { answer } = req.body;
  const questionid = req.params.questionid;
  const userid = req.user.userid;

  // Validate request body
  if (!answer) {
    return res.status(StatusCodes.BAD_REQUEST).json({
      message: "Please provide an answer.",
    });
  }

  // Check if answer is less than 200 characters
  
  if (answer.length > 200) {
    return res
      .status(400)
      .json({ msg: "Answer must be less than 200 characters" });
  }

  try {
    // Insert answer into database
    const [result] = await dbConnection.query(
      "INSERT INTO answers (userid, questionid, answer) VALUES (?, ?, ?)",
      [userid, questionid, answer]
    );

    // Check if insertion was successful
    if (result.affectedRows === 0) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        message: "Failed to insert answer.",
      });
    }

    // Respond with success message
    return res.status(StatusCodes.CREATED).json({
      message: "Answer posted successfully",
    });
  } catch (error) {
    console.error(error); // Log the error for debugging
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      message: "An unexpected error occurred.",
    });
  }
}

async function getAnswer(req, res) {
  const questionid = req.params.questionid;

  try {
    const [answers] = await dbConnection.query(
      `SELECT 
                answers.answerid, 
                answers.answer, 
                users.username, 
                questions.tag
            FROM 
                answers
                JOIN users ON answers.userid = users.userid
                JOIN questions ON answers.questionid = questions.questionid
            WHERE 
                questions.questionid = ?
            ORDER BY 
                answers.answerid ASC`,
      [questionid]
    );

    // Respond with fetched answers
    return res.status(StatusCodes.OK).json({ answers });
  } catch (error) {
    console.error(error); // Log the error for debugging
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      message: "An unexpected error occurred.",
    });
  }
}

module.exports = { answer, getAnswer };
