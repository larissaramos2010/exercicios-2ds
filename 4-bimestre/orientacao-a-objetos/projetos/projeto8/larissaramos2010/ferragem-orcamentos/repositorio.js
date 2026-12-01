
const fs = require("fs/promises")

const ARQUIVO = process.env.ARQUIVO_ORCAMENTOS || "orcamentos.json"

async function listar() {
    try {
        const dados = await fs.readFile(ARQUIVO, "utf-8")
        return JSON.parse(dados)
    } catch (erro) {
        if (erro.code === "ENOENT") {
            return []
        }

        throw erro
    }
}

async function salvar(orcamento) {
    const lista = await listar()

    lista.push(orcamento)

    await fs.writeFile(
        ARQUIVO,
        JSON.stringify(lista, null, 2)
    )

    return orcamento
}

async function atualizar(id, dados) {
    const lista = await listar()

    const indice = lista.findIndex(
        orcamento => orcamento.id === id
    )

    if (indice === -1) {
        return null
    }

    lista[indice] = {
        ...lista[indice],
        ...dados
    }

    await fs.writeFile(
        ARQUIVO,
        JSON.stringify(lista, null, 2)
    )

    return lista[indice]
}

async function remover(id) {
    const lista = await listar()

    const novaLista = lista.filter(
        orcamento => orcamento.id !== id
    )

    if (novaLista.length === lista.length) {
        return false
    }

    await fs.writeFile(
        ARQUIVO,
        JSON.stringify(novaLista, null, 2)
    )

    return true
}

module.exports = {
    listar,
    salvar,
    atualizar,
    remover
}
