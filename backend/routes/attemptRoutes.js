
const express = require("express");
const router = express.Router();

const Quiz = require("../models/Quiz");
const Attempt = require("../models/Attempt");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");


// =====================================
// SUBMIT QUIZ (STUDENT ONLY)
// =====================================

router.post(
    "/submit",
    authMiddleware,
    roleMiddleware("student"),
    async (req, res) => {
        try {
            const { quizId, answers } = req.body;

            if (!quizId || !Array.isArray(answers) || answers.length === 0) {
                return res.status(400).json({
                    message: "Quiz ID and answers are required"
                });
            }

            const quiz = await Quiz.findById(quizId);

            if (!quiz) {
                return res.status(404).json({
                    message: "Quiz not found"
                });
            }

            let score = 0;

            const checkedAnswers = [];

            for (const answer of answers) {
                const question = quiz.questions.id(answer.questionId);

                if (!question) {
                    return res.status(400).json({
                        message: "Invalid question ID"
                    });
                }

                const isCorrect =
                    question.correctAnswer === answer.selectedAnswer;

                if (isCorrect) {
                    score++;
                }

                checkedAnswers.push({
                    questionId: question._id,
                    selectedAnswer: answer.selectedAnswer,
                    isCorrect
                });
            }

            const totalQuestions = quiz.questions.length;

            const percentage =
                (score / totalQuestions) * 100;

            const newAttempt = new Attempt({
                student: req.user.id,
                quiz: quizId,
                answers: checkedAnswers,
                score,
                totalQuestions,
                percentage
            });

            await newAttempt.save();

            res.status(201).json({
                message: "Quiz submitted successfully!",
                result: {
                    score,
                    totalQuestions,
                    percentage: Number(percentage.toFixed(2))
                }
            });

        } catch (error) {
            res.status(500).json({
                message: "Error submitting quiz",
                error: error.message
            });
        }
    }
);


module.exports = router;
