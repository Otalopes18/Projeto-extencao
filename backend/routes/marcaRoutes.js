const express = require('express')
const router = express.Router();
const MarcaController =require('../controllers/marcaController')
const marcaController = new MarcaController();
const estaAutenticado = require('../middleware/estaAutenticado')
const checkGerente =require('../middleware/checkGerente')
router.get('/',estaAutenticado,marcaController.getAll)
router.post('/',checkGerente,marcaController.create)


checkGerente

module.exports=router;