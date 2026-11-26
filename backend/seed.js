
require("dotenv").config();

const mongoose = require("mongoose");
const Quiz = require("./models/Quiz");

const basicQuestions = [
  {
    questionText: "Which keyword declares a variable in JavaScript?",
    options: ["var", "let", "const", "All of these"],
    correctAnswer: "All of these"
  },
  {
    questionText: "Which symbol is used for single-line comments?",
    options: ["//", "/*", "#", "<!--"],
    correctAnswer: "//"
  },
  {
    questionText: "Which method prints output in the console?",
    options: ["console.log()", "print()", "echo()", "display()"],
    correctAnswer: "console.log()"
  },
  {
    questionText: "Which data type represents true or false?",
    options: ["String", "Boolean", "Number", "Object"],
    correctAnswer: "Boolean"
  },
  {
    questionText: "Which operator checks strict equality?",
    options: ["=", "==", "===", "!="],
    correctAnswer: "==="
  },
  {
    questionText: "Which method converts JSON text into an object?",
    options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.object()"],
    correctAnswer: "JSON.parse()"
  },
  {
    questionText: "Which keyword is used to define a function?",
    options: ["function", "method", "define", "func"],
    correctAnswer: "function"
  },
  {
    questionText: "Which array method adds an element at the end?",
    options: ["pop()", "push()", "shift()", "unshift()"],
    correctAnswer: "push()"
  },
  {
    questionText: "Which method removes the last array element?",
    options: ["push()", "shift()", "pop()", "slice()"],
    correctAnswer: "pop()"
  },
  {
    questionText: "What is the index of the first array element?",
    options: ["0", "1", "-1", "2"],
    correctAnswer: "0"
  },
  {
    questionText: "Which operator is used for addition?",
    options: ["+", "-", "*", "/"],
    correctAnswer: "+"
  },
  {
    questionText: "Which loop runs while a condition is true?",
    options: ["while", "switch", "case", "break"],
    correctAnswer: "while"
  },
  {
    questionText: "Which statement stops a loop?",
    options: ["continue", "break", "return", "skip"],
    correctAnswer: "break"
  },
  {
    questionText: "Which keyword creates a class?",
    options: ["class", "object", "struct", "new"],
    correctAnswer: "class"
  },
  {
    questionText: "Which method changes a string to uppercase?",
    options: ["toUpperCase()", "toLowerCase()", "upper()", "capitalize()"],
    correctAnswer: "toUpperCase()"
  },
  {
    questionText: "Which function converts a value to an integer?",
    options: ["parseInt()", "parseFloat()", "toString()", "NumberText()"],
    correctAnswer: "parseInt()"
  },
  {
    questionText: "Which keyword handles errors?",
    options: ["try", "catch", "finally", "All of these"],
    correctAnswer: "All of these"
  },
  {
    questionText: "Which operator means logical AND?",
    options: ["&&", "||", "!", "&"],
    correctAnswer: "&&"
  },
  {
    questionText: "Which method joins array elements into a string?",
    options: ["join()", "push()", "map()", "filter()"],
    correctAnswer: "join()"
  },
  {
    questionText: "Which keyword declares a block-scoped variable?",
    options: ["let", "var", "print", "static"],
    correctAnswer: "let"
  }
];

const advancedQuestions = [
  {
    questionText: "Which keyword declares a constant in JavaScript?",
    options: ["var", "let", "const", "static"],
    correctAnswer: "const"
  },
  {
    questionText: "What is a closure in JavaScript?",
    options: ["A function with access to its outer scope", "A loop", "An array", "A class"],
    correctAnswer: "A function with access to its outer scope"
  },
  {
    questionText: "What does the Promise.all() method do?",
    options: ["Waits for all promises", "Runs one promise only", "Stops promises", "Deletes promises"],
    correctAnswer: "Waits for all promises"
  },
  {
    questionText: "Which keyword is used for asynchronous functions?",
    options: ["async", "await", "Both async and await", "defer"],
    correctAnswer: "Both async and await"
  },
  {
    questionText: "What does the spread operator look like?",
    options: ["...", "&&", "=>", "::"],
    correctAnswer: "..."
  },
  {
    questionText: "Which method creates a new array by transforming elements?",
    options: ["map()", "filter()", "reduce()", "find()"],
    correctAnswer: "map()"
  },
  {
    questionText: "Which method returns elements that pass a condition?",
    options: ["filter()", "map()", "join()", "push()"],
    correctAnswer: "filter()"
  },
  {
    questionText: "What is the result of typeof null?",
    options: ["null", "object", "undefined", "boolean"],
    correctAnswer: "object"
  },
  {
    questionText: "Which symbol is used for arrow functions?",
    options: ["=>", "->", "::", "**"],
    correctAnswer: "=>"
  },
  {
    questionText: "What does the rest parameter collect?",
    options: ["Remaining arguments", "Only strings", "Only numbers", "Objects only"],
    correctAnswer: "Remaining arguments"
  },
  {
    questionText: "Which method executes a function after a delay?",
    options: ["setTimeout()", "setInterval()", "clearTimeout()", "delay()"],
    correctAnswer: "setTimeout()"
  },
  {
    questionText: "Which method repeatedly executes a function at intervals?",
    options: ["setInterval()", "setTimeout()", "repeat()", "loop()"],
    correctAnswer: "setInterval()"
  },
  {
    questionText: "What does the DOM stand for?",
    options: ["Document Object Model", "Data Object Method", "Digital Ordinance Model", "Document Oriented Module"],
    correctAnswer: "Document Object Model"
  },
  {
    questionText: "Which method selects an element by its ID?",
    options: ["getElementById()", "queryAll()", "getClass()", "selectId()"],
    correctAnswer: "getElementById()"
  },
  {
    questionText: "What does the 'this' keyword usually refer to?",
    options: ["The current execution context", "The previous function", "The HTML document always", "A new variable"],
    correctAnswer: "The current execution context"
  },
  {
    questionText: "Which storage persists after closing the browser?",
    options: ["localStorage", "sessionStorage", "Temporary variable", "Function scope"],
    correctAnswer: "localStorage"
  },
  {
    questionText: "What does JSON.stringify() do?",
    options: ["Converts an object to JSON text", "Parses JSON text", "Deletes an object", "Creates an array"],
    correctAnswer: "Converts an object to JSON text"
  },
  {
    questionText: "Which keyword prevents reassignment of a variable?",
    options: ["const", "let", "var", "function"],
    correctAnswer: "const"
  },
  {
    questionText: "What is the purpose of async/await?",
    options: ["To handle asynchronous operations", "To create CSS", "To declare classes", "To stop loops"],
    correctAnswer: "To handle asynchronous operations"
  },
  {
    questionText: "Which array method combines values into a single result?",
    options: ["reduce()", "map()", "filter()", "slice()"],
    correctAnswer: "reduce()"
  }
];

async function seedQuizzes() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected!");

    const basicQuiz = await Quiz.findOne({
      title: "JavaScript Basic Quiz"
    });

    const advancedQuiz = await Quiz.findOne({
      title: "JavaScript Advanced Quiz"
    });

    if (!basicQuiz || !advancedQuiz) {
      throw new Error("One or both quizzes were not found.");
    }

    basicQuiz.questions = basicQuestions;
    advancedQuiz.questions = advancedQuestions;

    await basicQuiz.save();
    await advancedQuiz.save();

    console.log("Success! Both quizzes now have 20 questions.");
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedQuizzes();
