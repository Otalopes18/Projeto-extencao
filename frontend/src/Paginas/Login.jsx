import { useState } from "react"
import AutenticacaoService from "../services/autenticacaoSevices";

function Login(){
 const [email,setEmail] =useState('')
 const [senha,setSenha] =useState('');
 const autenticacaoService = new AutenticacaoService()
 const handleLogin =async ()=>{

   try {
        // api
       await  autenticacaoService.autenticar(email,senha)
      
   } catch (error) {
    
   }

 }


 return ( <div>
     
    <h2>Login</h2>
<input type="text" placeholder="E-mail"
value={email}
onChange={e=>setEmail(e.target.value)} 
/>


<input type="password" placeholder="Senha"
value={senha}
onChange={e=>setSenha(e.target.value)} 
/>
<button type="button" onClick={handleLogin}  >Login</button>

     </div> )   

}

export default Login