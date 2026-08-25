import { Router } from "express";
import {
  criarMedico,
  listarMedicos,
  listarEspecialidadesDoMedico,
  vincularEspecialidade,
  desvincularEspecialidade,
  atualizarMedico,
  deletarMedico,
} from "../controllers/medicoController.js";

const router = Router();

router.post("/medicos", criarMedico);
router.get("/medicos", listarMedicos);
router.get("/medicos/:id/especialidades", listarEspecialidadesDoMedico);
router.post("/medicos/vincular", vincularEspecialidade);
router.delete("/medicos/:id/especialidades/:especialidadeId", desvincularEspecialidade);
router.put("/medicos", atualizarMedico);
router.delete("/medicos/:id", deletarMedico);

export default router;
