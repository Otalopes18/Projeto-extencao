const express = require('express');
const AutenticacaoController = require('../controllers/autenticacaoController');
const router = express.Router();
const autenticacaoController = new AutenticacaoController()
router.post('/',autenticacaoController.login)
router.post('/login2',autenticacaoController.login2)
module.exports=router