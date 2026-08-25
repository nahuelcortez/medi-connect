import prisma from "../config/prisma.js";

export async function criarEspecialidade(req, res) {
  const { nome, descricao } = req.body;

  if (!nome) {
    res.status(400).json({ erro: "O campo 'nome' é obrigatório." });
  }

  const especialidade = await prisma.especialidade.create({
    data: { nome, descricao },
  });

  res.status(201).json(especialidade);
}

export async function listarEspecialidades(req, res) {
  const especialidades = await prisma.especialidade.findMany();
  res.json(especialidades);
}

export async function atualizarEspecialidade(req, res) {
  const { id, nome, descricao } = req.body;

  const especialidade = await prisma.especialidade.update({
    where: { id: id },
    data: { nome: nome, descricao: descricao },
  });

  res.json(especialidade);
}
