import { Router } from "express";
import { mostrarLogin, registrarUsuario, login, logout } from "../Controllers/usuarioController";

const usuarioRoutes = Router();

usuarioRoutes.get("/login", mostrarLogin);
usuarioRoutes.post("/login", registrarUsuario);
usuarioRoutes.post("/user/login", login);
usuarioRoutes.get("/logout", logout);

export default usuarioRoutes;
