const jwt =require('jsonwebtoken')
const {JWT_CHAVE} =require('../constants')
const estaAutenticado =(req,res,next)=>{
    const token= req.headers.authorization?.split(' ')[1];
    if(!token){
        return res.status(401).json({error:'Token não fornecido'})
    }

    try{
        const decodificado= jwt.verify(token,JWT_CHAVE)
        req.user=decodificado;
        console.log('decodificado',decodificado)
        next();
    }catch (error){
        return res.status(401).json({error:'Token inválido'})

    }


}
module.exports =estaAutenticado;
