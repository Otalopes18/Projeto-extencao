import { createContext, useContext, useState } from "react";
import { jwtDecode } from 'jwt-decode'
import AutenticacaoService from "../services/autenticacaoSevices";
const AuthContext =createContext();

const autenticacaoService = new AutenticacaoService()
export const AuthProvider=({children})=>{

 const [AuthState,setIsAuthenticated] =useState(()=>{

    if(autenticacaoService.estaAutenticado()){
       
     const {email} = jwtDecode(localStorage.getItem('token'));
      
        return {email,isAuthenticated:true}   

    }else{
        return {email:"",isAuthenticated:false} 
    }

 })


 const login =async (email,senha)=>{

    await  autenticacaoService.autenticar(email,senha);
    if(autenticacaoService.estaAutenticado()){
        setIsAuthenticated({email,isAuthenticated:true})
    }
 }

 const logout =async ()=>{
    await autenticacaoService.logout();
    setIsAuthenticated(false)
 }

 return (
    <AuthContext.Provider value={{AuthState,login,logout}}>
        {children}
    </AuthContext.Provider>
 )

  

}//fim provedor

export const useAtuh =()=>{
    const context = useContext(AuthContext);
    if(!context){
        throw new Error('useAuth deve ser usado dentro de um AuthProvider')
    }

    return context
}

