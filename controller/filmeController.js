const filmeModel = require('../model/filmeModel')


const formatarFilme = (filme) => {
    return {
        ...filme,
        duracao: filme.duracao.toISOString().substring(11, 19),          
        data_lancamento: filme.data_lancamento.toISOString().substring(0, 10), 
        valor_unitario: filme.valor_unitario !== null ? Number(filme.valor_unitario) : null
    }
}


const listarFilmes = async (request, response) => {
    try {
        const filmes = await filmeModel.selecionarTodosFilmes()

        if (filmes.length === 0) {
            return response.status(404).json({ status: false, status_code: 404, message: 'Nenhum filme encontrado.' })
        }

        return response.status(200).json({
            status: true,
            status_code: 200,
            quantidade: filmes.length,
            filmes: filmes.map(formatarFilme)
        })
    } catch (error) {
        console.error(error)
        return response.status(500).json({ status: false, status_code: 500, message: 'Erro interno no servidor.' })
    }
}


const buscarFilmePorId = async (request, response) => {
    try {
        const id = Number(request.params.id)

        if (!Number.isInteger(id) || id <= 0) {
            return response.status(400).json({ status: false, status_code: 400, message: 'O ID deve ser um número inteiro positivo.' })
        }

        const filme = await filmeModel.selecionarFilmePorId(id)

        if (!filme) {
            return response.status(404).json({ status: false, status_code: 404, message: `Filme com ID ${id} não encontrado.` })
        }

        return response.status(200).json({ status: true, status_code: 200, filme: formatarFilme(filme) })
    } catch (error) {
        console.error(error)
        return response.status(500).json({ status: false, status_code: 500, message: 'Erro interno no servidor.' })
    }
}


const filtrarFilmes = async (request, response) => {
    try {
        const texto = request.query.nome

        if (!texto || texto.trim() === '') {
            return response.status(400).json({ status: false, status_code: 400, message: 'Informe o parâmetro "nome" para filtrar.' })
        }

        const filmes = await filmeModel.filtrarFilmesPorNome(texto.trim())

        if (filmes.length === 0) {
            return response.status(404).json({ status: false, status_code: 404, message: `Nenhum filme encontrado para "${texto}".` })
        }

        return response.status(200).json({
            status: true,
            status_code: 200,
            quantidade: filmes.length,
            filmes: filmes.map(formatarFilme)
        })
    } catch (error) {
        console.error(error)
        return response.status(500).json({ status: false, status_code: 500, message: 'Erro interno no servidor.' })
    }
}

module.exports = {
    listarFilmes,
    buscarFilmePorId,
    filtrarFilmes
}