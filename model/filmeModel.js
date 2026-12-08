const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const selecionarTodosFilmes = async () => {
    return await prisma.tbl_filme.findMany({
        orderBy: {id: 'asc'}
    })
}

const selecionarFilmePorId = async (id) => {
    return await prisma.tbl_filme.findUnique({
        where: {id: id}
    })
}

const filtrarFilmesPorNome = async (texto) => {
    return await prisma.tbl_filme.findMany({
        where: {
            OR:[
                {nome:  {contains: texto}},

                {sinopse: {contains: texto}}
            ]
        },
        orderBy: {id: 'asc'}
    })
}

module.exports = {
    selecionarTodosFilmes,
    selecionarFilmePorId,
    filtrarFilmesPorNome
}
