const express = require('express');
const {
  create,
  getAll,
  getOne,
  update,
  remove,
} = require('../controllers/contactController');
const protect = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.route('/').get(getAll).post(create);
router.route('/:id').get(getOne).put(update).delete(remove);

module.exports = router;
