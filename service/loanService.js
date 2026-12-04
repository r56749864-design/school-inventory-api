
const mongoose = require('mongoose');
const Loan = require('../model/loan');
const Item = require('../model/item');
const AppError = require('../util/appError');

const createLoan = async ({ userId, itemId, quantity, dueDate }) => {
  const requestedQuantity = Number(quantity);

  if (!Number.isInteger(requestedQuantity) || requestedQuantity < 1) {
    throw new AppError('Quantity must be a positive integer', 400);
  }

  const selectedItem = await Item.findOne({
    _id: itemId,
    archived: false
  }).populate('category', 'name');

  if (!selectedItem) {
    throw new AppError('Item not found', 404);
  }

  if (selectedItem.stock < requestedQuantity) {
    throw new AppError('Insufficient item stock', 400);
  }

  return Loan.create({
    user: userId,
    item: selectedItem._id,
    itemSnapshot: {
      name: selectedItem.name,
      category: selectedItem.category.name
    },
    quantity: requestedQuantity,
    dueDate,
    status: 'pending',
    created_by: String(userId),
    updated_by: String(userId)
  });
};

const verifyLoan = async ({ loanId, status, userId }) => {
  if (!['approved', 'rejected'].includes(status)) {
    throw new AppError('Status must be approved or rejected', 400);
  }

  const session = await mongoose.startSession();
  let verifiedLoan;

  try {
    await session.withTransaction(async () => {
      const loan = await Loan.findById(loanId).session(session);

      if (!loan || loan.archived) {
        throw new AppError('Loan not found', 404);
      }

      if (loan.status !== 'pending') {
        throw new AppError('Loan is not pending verification', 400);
      }

      if (status === 'approved') {
        const updatedItem = await Item.findOneAndUpdate(
          {
            _id: loan.item,
            archived: false,
            stock: { $gte: loan.quantity }
          },
          {
            $inc: { stock: -loan.quantity },
            $set: { updated_by: String(userId) }
          },
          { new: true, session }
        );

        if (!updatedItem) {
          throw new AppError(
            'Insufficient item stock for loan approval',
            400
          );
        }

        loan.status = 'borrowed';
      } else {
        loan.status = 'rejected';
      }

      loan.updated_by = String(userId);
      await loan.save({ session });

      verifiedLoan = loan;
    });

    return verifiedLoan;
  } finally {
    await session.endSession();
  }
};

const getMyLoans = async (userId) => {
  return Loan.find({
    user: userId,
    archived: false
  }).sort({ created_at: -1 });
};

const getMyLoanById = async ({ loanId, userId }) => {
  const loan = await Loan.findOne({
    _id: loanId,
    user: userId,
    archived: false
  });

  if (!loan) {
    throw new AppError('Loan not found', 404);
  }

  return loan;
};

const getAllLoans = async () => {
  return Loan.find({
    archived: false
  })
    .populate('user', 'name email')
    .sort({ created_at: -1 });
};

const getLoanById = async (loanId) => {
  const loan = await Loan.findOne({
    _id: loanId,
    archived: false
  }).populate('user', 'name email');

  if (!loan) {
    throw new AppError('Loan not found', 404);
  }

  return loan;
};

module.exports = {
  createLoan,
  verifyLoan,
  getMyLoans,
  getMyLoanById,
  getAllLoans,
  getLoanById
};
