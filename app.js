/*******************************************************************************
 * Objetivo: Servidor da API UniFECAF Flix
 * Responsável por: subir o Express, configurar middlewares e definir as rotas
 ******************************************************************************/

const express = require('express')
const cors = require('cors')

const app = express()
const PORT = process.env.PORT || 8080

// Middlewares
app.use(cors())          // libera o acesso de outras origens (front-end, Postman etc.)
app.use(express.json())  // permite ler JSON no corpo das requisições

// Rota de teste: confirma que o servidor está no ar
app.get('/', (request, response) => {
    response.status(200).json({ status: true, message: 'API UniFECAF Flix no ar 🎬' })
})

// TODO: rotas de filmes (v1/controle-filmes) entram aqui

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})
