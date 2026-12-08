const filmeModel = require('./model/filmeModel')

const testar = async () => {
    console.log('TODOS:', (await filmeModel.selecionarTodosFilmes()).length, 'filmes')
    console.log('ID 3:', (await filmeModel.selecionarFilmePorId(3))?.nome)
    console.log('ID 99:', await filmeModel.selecionarFilmePorId(99))
    console.log('SERTÃO:', (await filmeModel.filtrarFilmesPorNome('sertão')).map(f => f.nome))
}

testar()