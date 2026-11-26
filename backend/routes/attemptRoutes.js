
const express = require("express");
const router = express.Router();

const Quiz = require("../models/Quiz");
const Attempt = require("../models/Attempt");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// GET STUDENT QUIZ HISTORY
router.get(
    "/",
    authMiddleware,
    roleMiddleware("student"),
    async (req, res) => {
        try {
            const attempts = await Attempt.find({
                student: req.user.id
            })
                .populate("quiz", "title")
                .sort({ createdAt: -1 });

            res.status(200).json(attempts);

        } catch (error) {
            res.status(500).json({
                message: "Unable to fetch quiz history",
                error: error.message
            });
        }
    }
);

// SUBMIT QUIZ (STUDENT ONLY)
router.post(
    "/submit",
    authMiddleware,
    roleMiddleware("student"),
    async (req, res) => {
        try {
            const { quizId, answers } = req.body;

            if (!quizId || !Array.isArray(answers)) {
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

            const totalQuestions = quiz.questions.length;

            if (totalQuestions === 0) {
                return res.status(400).json({
                    message: "This quiz has no questions"
                });
            }

            if (answers.length !== totalQuestions) {
                return res.status(400).json({
                    message: "Please answer all questions"
                });
            }

            let score = 0;
            const checkedAnswers = [];
            const submittedQuestionIds = new Set();

            for (const answer of answers) {
                if (!answer.questionId || !answer.selectedAnswer) {
                    return res.status(400).json({
                        message: "Invalid answer data"
                    });
                }

                if (submittedQuestionIds.has(answer.questionId)) {
                    return res.status(400).json({
                        message: "Duplicate question answers are not allowed"
                    });
                }

                submittedQuestionIds.add(answer.questionId);

                const question = quiz.questions.id(answer.questionId);

                if (!question) {
                    return res.status(400).json({
                        message: "Invalid question ID"
                    });
                }

                if (!question.options.includes(answer.selectedAnswer)) {
                    return res.status(400).json({
                        message: "Invalid selected option"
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

            const percentage = (score / totalQuestions) * 100;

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
