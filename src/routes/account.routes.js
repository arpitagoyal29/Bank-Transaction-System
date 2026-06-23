const express = require('express');
const authMiddlware = require('../middleware/auth.middleware');
const accountController = require('../controllers/account.controller');

const router = express.Router();

/**
 * - POST /api/accounts/
 * - create a new account
 * - protected route
 */
router.post('/',authMiddlware.authMiddleware,accountController.createAccountController);

module.exports = router;