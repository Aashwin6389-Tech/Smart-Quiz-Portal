
const express = require("express");
const router = express.Router();

const Quiz = require("../models/Quiz");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Remove correct answers before sending quiz to students
const hideCorrectAnswers = (quiz) => {
    const quizObject = quiz.toObject();

    quizObject.questions = quizObject.questions.map((question) => ({
        _id: question._id,
        questionText: question.questionText,
        options: question.options
    }));

    return quizObject;
};


// CREATE A NEW QUIZ (ADMIN ONLY)
router.post(
    "/",
    authMiddleware,
    roleMiddleware("admin"),
    async (req, res) => {
        try {
            const { title, description, questions } = req.body;

            const newQuiz = new Quiz({
                title,
                description,
                questions,
                createdBy: req.user.id
            });

            const savedQuiz = await newQuiz.save();

            res.status(201).json({
                message: "Quiz created successfully!",
                quiz: savedQuiz
            });

        } catch (error) {
            res.status(500).json({
                message: "Error creating quiz",
                error: error.message
            });
        }
    }
);


// GET ALL QUIZZES (LOGIN REQUIRED)
router.get(
    "/",
    authMiddleware,
    async (req, res) => {
        try {
            const quizzes = await Quiz.find();

            const safeQuizzes = quizzes.map(hideCorrectAnswers);

            res.status(200).json(safeQuizzes);

        } catch (error) {
            res.status(500).json({
                message: "Error fetching quizzes",
                error: error.message
            });
        }
    }
);


// GET QUIZ WITH ANSWERS (ADMIN ONLY)
router.get(
    "/admin/:id",
    authMiddleware,
    roleMiddleware("admin"),
    async (req, res) => {
        try {
            const quiz = await Quiz.findById(req.params.id);

            if (!quiz) {
                return res.status(404).json({
                    message: "Quiz not found"
                });
            }

            res.status(200).json(quiz);

        } catch (error) {
            res.status(500).json({
                message: "Error fetching admin quiz",
                error: error.message
            });
        }
    }
);


// GET QUIZ BY ID (LOGIN REQUIRED)
router.get(
    "/:id",
    authMiddleware,
    async (req, res) => {
        try {
            const quiz = await Quiz.findById(req.params.id);

            if (!quiz) {
                return res.status(404).json({
                    message: "Quiz not found"
                });
            }

            res.status(200).json(hideCorrectAnswers(quiz));

        } catch (error) {
            res.status(500).json({
                message: "Error fetching quiz",
                error: error.message
            });
        }
    }
);


// UPDATE QUIZ (ADMIN ONLY)
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    async (req, res) => {
        try {
            const { title, description, questions } = req.body;

            const updatedQuiz = await Quiz.findByIdAndUpdate(
                req.params.id,
                {
                    title,
                    description,
                    questions
                },
                {
                    new: true,
                    runValidators: true
                }
            );

            if (!updatedQuiz) {
                return res.status(404).json({
                    message: "Quiz not found"
                });
            }

            res.status(200).json({
                message: "Quiz updated successfully!",
                quiz: updatedQuiz
            });

        } catch (error) {
            res.status(500).json({
                message: "Error updating quiz",
                error: error.message
            });
        }
    }
);


// DELETE QUIZ (ADMIN ONLY)
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    async (req, res) => {
        try {
            const deletedQuiz = await Quiz.findByIdAndDelete(
                req.params.id
            );

            if (!deletedQuiz) {
                return res.status(404).json({
                    message: "Quiz not found"
                });
            }

            res.status(200).json({
                message: "Quiz deleted successfully!"
            });

        } catch (error) {
            res.status(500).json({
                message: "Error deleting quiz",
                error: error.message
            });
        }
    }
);


module.exports = router;
