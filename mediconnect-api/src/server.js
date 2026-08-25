import "dotenv/config";
import express from "express";
import cors from "cors";
import medicoRoutes from "./routes/medicoRoutes.js";
import especialidadeRoutes from "./routes/especialidadeRoutes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ mensagem: "MediConnect API está no ar" });
});

app.use(medicoRoutes);
app.use(especialidadeRoutes);

app.use((req, res) => {
  res.status(404).json({ erro: "Rota não encontrada." });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
