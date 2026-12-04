
const express = require('express');
const router = express.Router();

const {
  createLoan,
  verifyLoan,
  getMyLoans,
  getMyLoanById,
  getAllLoans,
  getLoanById
} = require('../controller/loanController');

const protect = require('../middleware/protect');
const restrictTo = require('../middleware/restrictTo');

/**
 * @swagger
 * tags:
 *   name: Loans
 *   description: Loan management
 */

router.use(protect);

/**
 * @swagger
 * /api/loans:
 *   post:
 *     summary: Submit a loan request
 *     tags: [Loans]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - item
 *               - quantity
 *               - dueDate
 *             properties:
 *               item:
 *                 type: string
 *                 description: Item ID
 *               quantity:
 *                 type: integer
 *                 minimum: 1
 *               dueDate:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       201:
 *         description: Loan request created successfully
 *       400:
 *         description: Invalid request or insufficient stock
 *       404:
 *         description: Item not found
 */
router.post('/', createLoan);

/**
 * @swagger
 * /api/loans/my:
 *   get:
 *     summary: Get my loan history
 *     tags: [Loans]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Loan history retrieved successfully
 */
router.get('/my', getMyLoans);

/**
 * @swagger
 * /api/loans/my/{id}:
 *   get:
 *     summary: Get my loan detail
 *     tags: [Loans]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Loan detail retrieved successfully
 *       404:
 *         description: Loan not found
 */
router.get('/my/:id', getMyLoanById);

/**
 * @swagger
 * /api/loans:
 *   get:
 *     summary: Get all loans (Admin)
 *     tags: [Loans]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: All loans retrieved successfully
 *       403:
 *         description: Admin access required
 */
router.get('/', restrictTo('admin'), getAllLoans);

/**
 * @swagger
 * /api/loans/{id}:
 *   get:
 *     summary: Get any loan detail (Admin)
 *     tags: [Loans]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Loan detail retrieved successfully
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Loan not found
 */
router.get('/:id', restrictTo('admin'), getLoanById);

/**
 * @swagger
 * /api/loans/{id}/status:
 *   patch:
 *     summary: Approve or reject a loan (Admin)
 *     tags: [Loans]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [approved, rejected]
 *     responses:
 *       200:
 *         description: Loan verification completed
 *       400:
 *         description: Invalid status or loan is not pending
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Loan not found
 */
router.patch('/:id/status', restrictTo('admin'), verifyLoan);

module.exports = router;
