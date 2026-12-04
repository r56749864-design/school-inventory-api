
const catchAsync = require('../util/catchAsync');
const returnService = require('../service/returnService');

// User mengajukan pengembalian
const createReturn = catchAsync(async (req, res) => {
  const returnRequest = await returnService.createReturn({
    loanId: req.body.loanId,
    userId: req.user._id,
    condition: req.body.condition
  });

  res.status(201).json({
    success: true,
    message: 'Return request submitted successfully',
    data: {
      return: returnRequest
    }
  });
});

// User melihat riwayat pengembalian miliknya
const getMyReturns = catchAsync(async (req, res) => {
  const returns = await returnService.getMyReturns(req.user._id);

  res.status(200).json({
    success: true,
    results: returns.length,
    data: {
      returns
    }
  });
});

// Admin melihat seluruh riwayat pengembalian
const getAllReturns = catchAsync(async (req, res) => {
  const returns = await returnService.getAllReturns();

  res.status(200).json({
    success: true,
    results: returns.length,
    data: {
      returns
    }
  });
});

// Admin memverifikasi pengembalian
const verifyReturn = catchAsync(async (req, res) => {
  const { status } = req.body;

  await returnService.verifyReturn({
    returnId: req.params.id,
    status,
    userId: req.user._id
  });

  res.status(200).json({
    success: true,
    message: status === 'approved'
      ? 'Return approved and stock restored successfully'
      : 'Return request rejected'
  });
});

module.exports = {
  createReturn,
  getMyReturns,
  getAllReturns,
  verifyReturn
};
