import { Router } from "express";
import {
  criarEspecialidade,
  listarEspecialidades,
  atualizarEspecialidade,
} from "../controllers/especialidadeController.js";

const router = Router();

router.post("/especialidades", criarEspecialidade);
router.get("/especialidades", listarEspecialidades);
router.put("/especialidades", atualizarEspecialidade);

export default router;
