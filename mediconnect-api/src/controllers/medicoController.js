import prisma from "../config/prisma.js";

export async function criarMedico(req, res) {
  const { nome, crm } = req.body;

  if (!nome || !crm) {
    res.status(400).json({ erro: "Os campos 'nome' e 'crm' são obrigatórios." });
  }

  const medico = await prisma.medico.create({ data: { nome, crm } });
  res.status(201).json(medico);
}

export async function listarMedicos(req, res) {
  const medicos = await prisma.medico.findMany({
    include: { especialidades: { include: { especialidade: true } } },
  });

  res.json(medicos);
}

export async function listarEspecialidadesDoMedico(req, res) {
  const medico = await prisma.medico.findUnique({
    where: { id: req.params.id },
    include: { especialidades: { include: { especialidade: true } } },
  });

  res.json(medico.especialidades);
}

export async function vincularEspecialidade(req, res) {
  const { medicoId, especialidadeId } = req.body;

  const vinculo = await prisma.medicoEspecialidade.create({
    data: { medicoId, especialidadeId },
  });

  res.status(201).json(vinculo);
}

export async function desvincularEspecialidade(req, res) {
  const { id, especialidadeId } = req.params;

  await prisma.medicoEspecialidade.deleteMany({
    where: { medicoId: id, especialidadeId: especialidadeId },
  });

  res.status(204).send();
}

export async function atualizarMedico(req, res) {
  const { id, nome, crm } = req.body;

  const medico = await prisma.medico.update({
    where: { id: id },
    data: { nome: nome, crm: crm },
  });

  res.json(medico);
}

export async function deletarMedico(req, res) {
  await prisma.medico.delete({ where: { id: req.params.id } });
  res.status(204).send();
}
