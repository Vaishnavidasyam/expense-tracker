const express = require('express');
const router = express.Router();
const accountController = require('../controllers/accountController');
const auth = require('../middleware/auth');

router.use(auth);

router.post('/', accountController.createAccount);
router.get('/', accountController.getAccounts);
router.patch('/:id/balance', accountController.updateBalance);

module.exports = router;
