import { Request, Response } from "express";
import { buscarEmail, inserirUsuario } from "../models/usuario";

export function mostrarLogin(req: Request, res: Response) {
  res.render("login", { response: null });
}

export async function registrarUsuario(req: Request, res: Response) {
  const { nome, email, senha } = req.body;

  if (!nome || !email || !senha) {
    return res.render("login", {
      response: { type: "error", value: "Preencha todos os campos de cadastro." }
    });
  }

  const existe = await buscarEmail(email);

  if (existe) {
    return res.render("login", {
      response: { type: "error", value: "E-mail já cadastrado." }
    });
  }

  await inserirUsuario({ nome, email, senha });

  return res.render("login", {
    response: { type: "success", value: "Usuário cadastrado com sucesso. Faça login." }
  });
}

export async function login(req: Request, res: Response) {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.render("login", {
      response: { type: "error", value: "Informe e-mail e senha." }
    });
  }

  const usuario = await buscarEmail(email);

  if (!usuario || usuario.senha !== senha) {
    return res.render("login", {
      response: { type: "error", value: "E-mail ou senha inválidos." }
    });
  }

  (req.session as any).usuario = {
    id: usuario.id_usuario,
    nome: usuario.nome,
    email: usuario.email
  };

  res.redirect("/contatos");
}

export function logout(req: Request, res: Response) {
  req.session.destroy(() => {
    res.redirect("/login");
  });
}
