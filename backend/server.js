const express =require('express')
const cors = require('cors');
const app =express()
port=3001;
app.use(express.json());
app.use(cors())
const marcaRoutes = require('./routes/marcaRoutes')
const autenticacaoRoutes =require('./routes/autenticacaoRoutes')
app.use('/marca',marcaRoutes)
app.use('/autenticacao',autenticacaoRoutes)


app.listen(port,()=>{

    console.log('Rodando na porta:',port)
})

