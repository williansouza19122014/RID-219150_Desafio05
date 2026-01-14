const express = require('express')
const cors = require('cors')
const path = require('path')
const fs = require('fs/promises')

const app = express()
app.use(cors())
app.use(express.json())

const DATA_PATH = path.resolve(__dirname, 'data', 'livros.json')

const readLivros = async () => {
  try {
    const content = await fs.readFile(DATA_PATH, 'utf-8')
    return JSON.parse(content)
  } catch (error) {
    if (error.code === 'ENOENT') return []
    throw error
  }
}

const writeLivros = async (livros) => {
  await fs.writeFile(DATA_PATH, JSON.stringify(livros, null, 2), 'utf-8')
}

const buildLivroPayload = (payload, fallbackId) => {
  if (!payload) return null
  const id = Number(payload.id ?? fallbackId)
  const num_paginas = Number(payload.num_paginas)
  const titulo = (payload.titulo ?? '').toString().trim()
  const isbn = (payload.isbn ?? '').toString().trim()
  const editora = (payload.editora ?? '').toString().trim()

  if (!Number.isInteger(id) || id <= 0) return null
  if (!Number.isInteger(num_paginas) || num_paginas <= 0) return null
  if (!titulo || !isbn || !editora) return null

  return { id, titulo, num_paginas, isbn, editora }
}

const respondServerError = (res, error) => {
  console.error(error)
  res.status(500).json({ mensagem: 'Erro interno no servidor' })
}

app.get('/livros', async (req, res) => {
  try {
    const livros = await readLivros()
    res.json(livros)
  } catch (error) {
    respondServerError(res, error)
  }
})

app.get('/livros/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
      return res.status(400).json({ mensagem: 'ID inválido' })
    }

    const livros = await readLivros()
    const livro = livros.find((item) => item.id === id)

    if (!livro) {
      return res.status(404).json({ mensagem: 'Livro não encontrado' })
    }

    res.json(livro)
  } catch (error) {
    respondServerError(res, error)
  }
})

app.post('/livros', async (req, res) => {
  try {
    const novoLivro = buildLivroPayload(req.body)
    if (!novoLivro) {
      return res.status(400).json({ mensagem: 'Dados do livro inválidos' })
    }

    const livros = await readLivros()
    if (livros.some((item) => item.id === novoLivro.id)) {
      return res.status(409).json({ mensagem: 'Já existe um livro com este ID' })
    }

    livros.push(novoLivro)
    await writeLivros(livros)

    res.status(201).json({ mensagem: 'Livro cadastrado com sucesso', livro: novoLivro })
  } catch (error) {
    respondServerError(res, error)
  }
})

app.put('/livros/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
      return res.status(400).json({ mensagem: 'ID inválido' })
    }

    const livros = await readLivros()
    const index = livros.findIndex((item) => item.id === id)

    if (index === -1) {
      return res.status(404).json({ mensagem: 'Livro não encontrado' })
    }

    const livroAtualizado = buildLivroPayload(req.body, id)
    if (!livroAtualizado) {
      return res.status(400).json({ mensagem: 'Dados do livro inválidos' })
    }

    livros[index] = livroAtualizado
    await writeLivros(livros)

    res.json({ mensagem: 'Livro atualizado com sucesso', livro: livroAtualizado })
  } catch (error) {
    respondServerError(res, error)
  }
})

app.delete('/livros/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
      return res.status(400).json({ mensagem: 'ID inválido' })
    }

    const livros = await readLivros()
    const index = livros.findIndex((item) => item.id === id)

    if (index === -1) {
      return res.status(404).json({ mensagem: 'Livro não encontrado' })
    }

    livros.splice(index, 1)
    await writeLivros(livros)

    res.json({ mensagem: 'Livro removido com sucesso' })
  } catch (error) {
    respondServerError(res, error)
  }
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`API rodando na porta ${PORT}`)
})
