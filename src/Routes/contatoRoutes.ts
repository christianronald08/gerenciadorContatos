import { Router } from "express";
import { auth } from "../middlewares/auth";
import {
  listarContatosController,
  cadastrarContatoController,
  editarContatoController,
  excluirContatoController
} from "../Controllers/contatoController";

const contatoRoutes = Router();

contatoRoutes.get("/contatos", auth, listarContatosController);
contatoRoutes.post("/contatos/cadastrar", auth, cadastrarContatoController);
contatoRoutes.post("/contatos/editar", auth, editarContatoController);
contatoRoutes.get("/contatos/excluir/:id", auth, excluirContatoController);

export default contatoRoutes;
