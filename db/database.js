const dbConfig = require("./dbConfig");

const createTables = async () => {
  let users = `CREATE TABLE if not exists users(
    userid INT(20) NOT NULL AUTO_INCREMENT,
    username VARCHAR(20) NOT NULL,
    firstname VARCHAR(20) NOT NULL,
    lastname VARCHAR(20) NOT NULL,
    email VARCHAR(40) NOT NULL,
    password VARCHAR(100) NOT NULL,
    PRIMARY KEY(userid)
);`;

  let questions = `CREATE TABLE  if not exists questions(
    id INT(20) NOT NULL AUTO_INCREMENT,
    questionid VARCHAR(100) NOT NULL UNIQUE,
    userid INT(20) NOT NULL,
    title VARCHAR(50) NOT NULL,
    description VARCHAR(200) NOT NULL,
    tag VARCHAR(20),
    PRIMARY KEY(id),
    FOREIGN KEY(userid) REFERENCES users(userid)
);`;

  let answers = `CREATE TABLE  if not exists answers(
    answerid INT(20) NOT NULL AUTO_INCREMENT,
    userid INT(20) NOT NULL,
    questionid VARCHAR(100) NOT NULL,
    answer VARCHAR(200) NOT NULL,
    PRIMARY KEY(answerid),
    FOREIGN KEY(questionid) REFERENCES questions(questionid),
    FOREIGN KEY(userid) REFERENCES users(userid)
);`;

  const talbleList = [users, questions, answers];
  talbleList.map(async (query) => {
    try {
      const [result] = await dbConfig.query(query);
      console.log("result", result);
    } catch (error) {
      console.log("error on database tables ", error);
    }
  });
};
module.exports = { createTables };
