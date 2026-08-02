const express = require('express');
const {
  create,
  getAll,
  getOne,
  update,
  remove,
} = require('../controllers/transactionController');
const protect = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

router.use(protect);

router
  .route('/')
  .get(getAll)
  .post(upload.single('receipt'), create);

router
  .route('/:id')
  .get(getOne)
  .put(upload.single('receipt'), update)
  .delete(remove);

module.exports = router;
