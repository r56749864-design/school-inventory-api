
const catchAsync = require('../util/catchAsync');
const loanService = require('../service/loanService');

const createLoan = catchAsync(async (req, res) => {
  const loan = await loanService.createLoan({
    userId: req.user._id,
    itemId: req.body.item,
    quantity: req.body.quantity,
    dueDate: req.body.dueDate
  });

  res.status(201).json({
    success: true,
    message: 'Loan request submitted successfully',
    data: { loan }
  });
});

const verifyLoan = catchAsync(async (req, res) => {
  const { status } = req.body;

  const loan = await loanService.verifyLoan({
    loanId: req.params.id,
    status,
    userId: req.user._id
  });

  res.status(200).json({
    success: true,
    message: status === 'approved'
      ? 'Loan approved successfully'
      : 'Loan rejected successfully',
    data: { loan }
  });
});

const getMyLoans = catchAsync(async (req, res) => {
  const loans = await loanService.getMyLoans(req.user._id);

  res.status(200).json({
    success: true,
    results: loans.length,
    data: { loans }
  });
});

const getMyLoanById = catchAsync(async (req, res) => {
  const loan = await loanService.getMyLoanById({
    loanId: req.params.id,
    userId: req.user._id
  });

  res.status(200).json({
    success: true,
    data: { loan }
  });
});

const getAllLoans = catchAsync(async (req, res) => {
  const loans = await loanService.getAllLoans();

  res.status(200).json({
    success: true,
    results: loans.length,
    data: { loans }
  });
});

const getLoanById = catchAsync(async (req, res) => {
  const loan = await loanService.getLoanById(req.params.id);

  res.status(200).json({
    success: true,
    data: { loan }
  });
});

module.exports = {
  createLoan,
  verifyLoan,
  getMyLoans,
  getMyLoanById,
  getAllLoans,
  getLoanById
};
