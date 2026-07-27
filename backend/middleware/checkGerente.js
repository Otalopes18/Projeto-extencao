const jwt =require('jsonwebtoken')
const {JWT_CHAVE} =require('../constants')
const checkGerente =(req,res,next)=>{
    const token= req.headers.authorization?.split(' ')[1];
    if(!token){
        return res.status(401).json({error:'Token não fornecido'})
    }

    try{
        const decodificado= jwt.verify(token,JWT_CHAVE)
      
        req.user=decodificado;

        if (decodificado.perfil!== 'gerente') {
            return res.status(403).json({ error: 'Acesso negado' });
          }
          
        console.log('decodificado',decodificado.perfil)
          next();


    
    
    }catch (error){
        return res.status(401).json({error:'Token inválido'})

    }


}
module.exports =checkGerente;





// const response = await fetch(`${API_BASE_URL}/marca`,{

//     headers:{
//         'Content-Type': 'application/json',
//         Authorization:`Bearer ${this.token}`
//     }
// })