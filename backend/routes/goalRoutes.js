const express = require('express');
const router = express.Router();
const goalController = require('../controllers/goalController');
const auth = require('../middleware/auth');

router.use(auth);

router.post('/', goalController.createGoal);
router.get('/', goalController.getGoals);
router.patch('/:id/progress', goalController.updateProgress);

module.exports = router;
