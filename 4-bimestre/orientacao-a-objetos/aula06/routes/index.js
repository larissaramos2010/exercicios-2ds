
const express = require("express")

const router = express.Router()

const alunosRouter = require("./aluno")

router.get("/", (req, res) => {
  res.json({ mensagem: "API da Escola" })
})

router.use("/alunos", alunosRouter)

module.exports = router
