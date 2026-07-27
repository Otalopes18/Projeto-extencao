const Marca = require('../model/entidades/marca')
const marca = new Marca()
class MarcaController{

async getAll(req,res){
    try{
        const result= await marca.getAll()
       return res.status(200).json(result)
    }
    catch(err){
    console.log('Erro ao buscar registros: ' + err)
     res.status(500).json({ error: 'Erro ao buscar registros' })

    }

}

async create(req,res){
    try{
        
       return res.status(200).json("Marca criada!!!")
    }
    catch(err){
    console.log('Erro ao buscar registros: ' + err)
     res.status(500).json({ error: 'Erro ao buscar registros' })

    }

}

}

module.exports=MarcaController