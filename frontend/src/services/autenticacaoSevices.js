import { jwtDecode } from 'jwt-decode'
const API_BASE_URL = 'http://localhost:3001'; 

class AutenticacaoService {





 async autenticar (email,senha){

    try {
        const response = await fetch(`${API_BASE_URL}/autenticacao`,{
             method:'POST',
            headers:{
               'Content-Type': 'application/json',
            },
            body:JSON.stringify({email,senha})

          })

                        
           
          const dados = await response.json()
          if (response.status === 401) {
            const { error } = dados;
            throw new Error(error);
        }

         if(response.ok){
           localStorage.setItem('token',dados.token)
         }


          return dados;

    } catch (error) {
        
    }

 }

 estaAutenticado =()=>{
   
     try {
        const token = localStorage.getItem('token');

         if(token){
            const tokenDecodificado = jwtDecode(token);
            const tempoAtual = Date.now()/1000;
            if(tokenDecodificado.exp<tempoAtual){
                return false;
            }
            return true

         }
        
     } catch (error) {
        return false;
     }
   
 }

 logout=()=>{
    localStorage.removeItem('token')
    return false
 }

}

export default AutenticacaoService