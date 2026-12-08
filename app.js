const express = require('express')
const cors = require('cors')
const filmeController = require('./controller/filmeController')

const app = express()
const PORT = process.env.PORT || 8080


app.use(cors())          // libera o acesso de outras origens (front-end, Postman etc.)
app.use(express.json())  // permite ler JSON no corpo das requisições

// Rota de teste: confirma que o servidor está no ar
app.get('/', (request, response) => {
    response.status(200).json({ status: true, message: 'API UniFECAF Flix no ar 🎬' })
})



// Rotas de filmes
app.get('/v1/controle-filmes/filme', filmeController.listarFilmes)
app.get('/v1/controle-filmes/filme/:id', filmeController.buscarFilmePorId)
app.get('/v1/controle-filmes/filtro/filme', filmeController.filtrarFilmes)

// Qualquer rota que não exista cai aqui
app.use((request, response) => {
    response.status(404).json({ status: false, status_code: 404, message: 'Rota não encontrada.' })
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})
