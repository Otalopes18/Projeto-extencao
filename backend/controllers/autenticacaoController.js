const jwt =require('jsonwebtoken')
const {JWT_CHAVE} =require('../constants')
class AutenticacaoController{

     async login(req,res){

        try {
            const {email,senha}=req.body;
          
            if(email=='mauricio' && senha=='123'){

                const perfil='comum'
                const token =jwt.sign({email,perfil},JWT_CHAVE,{expiresIn:60*60})
                res.json({token})
            }else{
                res.status(401).json({error:'Credenciais inválidas'})
            }


            // if(email=='gerente@unoeste.br' && senha=='123'){

            //     const perfil='gerente'
            //     const token =jwt.sign({email,perfil},JWT_CHAVE,{expiresIn:60*60})
            //     res.json({token})
            // }else{
            //     res.status(401).json({error:'Credenciais inválidas'})
            // }


        } catch (error) {
            console.log('Erro ao realizar login',error)
            res.status(500).json({error:'Erro ao realizar login'})
        }
     }

     async login2(req,res){

        try {
            const {email,senha}=req.body;
          
            if(email=='mauricio@unoeste.br' && senha=='123'){

                const perfil='comum'
                const token =jwt.sign({email,perfil},JWT_CHAVE,{expiresIn:60*60})
                res.json({token})
            }else{
                res.status(401).json({error:'Credenciais inválidas'})
            }


      


        } catch (error) {
            console.log('Erro ao realizar login',error)
            res.status(500).json({error:'Erro ao realizar login'})
        }
     }


}
module.exports=AutenticacaoController