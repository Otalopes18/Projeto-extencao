class Marca {

    async getAll(){
        const marcas=[{id:1,descricao:'LG'},{id:2,descricao:'Lenovo'},{id:3,descricao:'Outra marca'}]      //await banco.ExcutaComando('select * from marca')
        return marcas;
     }
}
module.exports=Marca