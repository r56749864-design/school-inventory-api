
const Return = require('../model/return');
const Loan = require('../model/loan');
const Item = require('../model/item');
const AppError = require('../util/appError');

const createReturn = async ({ loanId, userId, condition }) => {
  const loan = await Loan.findOne({
    _id: loanId,
    user: userId,
    archived: false
  });

  if (!loan) {
    throw new AppError('Loan not found', 404);
  }

  if (loan.status !== 'borrowed') {
    throw new AppError('Only borrowed loans can be returned', 400);
  }

  const existingReturn = await Return.findOne({
    loan: loanId,
    status: 'pending',
    archived: false
  });

  if (existingReturn) {
    throw new AppError('Return request is already pending', 409);
  }

  return Return.create({
    loan: loanId,
    condition,
    status: 'pending',
    created_by: String(userId),
    updated_by: String(userId)
  });
};

const getMyReturns = async (userId) => {
  const loans = await Loan.find({
    user: userId
  }).select('_id');

  const loanIds = loans.map((loan) => loan._id);

  return Return.find({
    loan: { $in: loanIds },
    archived: false
  })
    .populate({
      path: 'loan',
      select: 'itemSnapshot quantity status dueDate'
    })
    .sort({ created_at: -1 });
};

const getAllReturns = async () => {
  return Return.find({
    archived: false
  })
    .populate({
      path: 'loan',
      select: 'user itemSnapshot quantity status dueDate'
    })
    .sort({ created_at: -1 });
};

const verifyReturn = async ({ returnId, status, userId }) => {
  if (!['approved', 'rejected'].includes(status)) {
    throw new AppError('Status must be approved or rejected', 400);
  }

  const returnRequest = await Return.findOne({
    _id: returnId,
    status: 'pending',
    archived: false
  });

  if (!returnRequest) {
    throw new AppError('Pending return request not found', 404);
  }

  const loan = await Loan.findById(returnRequest.loan);

  if (!loan || loan.status !== 'borrowed') {
    throw new AppError('Loan is not in borrowed status', 400);
  }

  if (status === 'rejected') {
    returnRequest.status = 'rejected';
    returnRequest.updated_by = String(userId);
    returnRequest.updated_at = Date.now();

    await returnRequest.save();

    return null;
  }

  const session = await Loan.startSession();

  try {
    await session.withTransaction(async () => {
      const updatedReturn = await Return.findOneAndUpdate(
        {
          _id: returnRequest._id,
          status: 'pending'
        },
        {
          status: 'approved',
          updated_by: String(userId),
          updated_at: Date.now()
        },
        {
          new: true,
          session
        }
      );

      if (!updatedReturn) {
        throw new AppError(
          'Return request has already been processed',
          409
        );
      }

      const updatedLoan = await Loan.findOneAndUpdate(
        {
          _id: loan._id,
          status: 'borrowed'
        },
        {
          status: 'returned',
          updated_by: String(userId),
          updated_at: Date.now()
        },
        {
          new: true,
          session
        }
      );

      if (!updatedLoan) {
        throw new AppError('Loan has already been processed', 409);
      }

      const updatedItem = await Item.findByIdAndUpdate(
        loan.item,
        {
          $inc: {
            stock: loan.quantity
          },
          updated_by: String(userId),
          updated_at: Date.now()
        },
        {
          new: true,
          session
        }
      );

      if (!updatedItem) {
        throw new AppError('Item not found', 404);
      }
    });

    return true;
  } finally {
    await session.endSession();
  }
};

module.exports = {
  createReturn,
  getMyReturns,
  getAllReturns,
  verifyReturn
};
