import { useEffect, useState } from "react";
import MarcaService from "../services/marcaService";
 import { useAtuh } from "../Contexts/AuthContext";
const  marcaService = new MarcaService();
function ListaDeMarcas (){

  const {AuthState} =useAtuh();
  const {logout} =useAtuh();
  const {email} =AuthState;


  const [marcas,setMarcas] =useState([])

  const carregaMarcas = async ()=> {

   try{
        //obter dados api
         const dados = await marcaService.getAllMarcas()
         setMarcas(dados)
   }catch(erro){
      console.log('Erro ao obter marcas',erro)

   }

  }

  useEffect(()=>{
     carregaMarcas()

  },[])


  return (

     <div>
           Usuario Logado <h1>{email}</h1>
         <button type="button" onClick={logout} >Sair</button>
         <ul>
            {
                marcas.map((marca)=>(
                    <li>
                    { marca.descricao}
                                    </li>

                ))

            }
         </ul>

     </div>
  )


}

export default ListaDeMarcas;