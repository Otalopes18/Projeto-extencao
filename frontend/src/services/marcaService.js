const API_BASE_URL = 'http://localhost:3001'; 

class MarcaService {

    constructor (){
        this.token= localStorage.getItem('token')
        window.console.log( this.token)
    }

    async getAllMarcas() {

        try{
           const response = await fetch(`${API_BASE_URL}/marca`,{
            
             headers:{
                'Content-Type': 'application/json',
                Authorization:`Bearer ${this.token}`
             }

           })
           
           if(!response.ok){
             console.log('sem dados')
             throw new Error('Erro ao buscar marcas')
           }
           const dados = await response.json()

           return dados;

        }catch(error){

            console.log('Erro ao obter dados api',error)
        }
    }
}

export default MarcaService