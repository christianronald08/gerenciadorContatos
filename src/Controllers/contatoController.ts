import { Request, Response } from "express";
import { listarContatos, inserirContato, atualizarContato, excluirContato } from "../models/contato";

export async function listarContatosController(req: Request, res: Response) {
  const usuario = (req.session as any).usuario;
  const contatos = await listarContatos(usuario.id);
  res.render("contatos_list", { usuario, contatos });
}

export async function cadastrarContatoController(req: Request, res: Response) {
  const usuario = (req.session as any).usuario;

  await inserirContato({
    id_usuario: usuario.id,
    nome: req.body.nome,
    sobrenome: req.body.sobrenome || null,
    telefone: req.body.telefone || null,
    email: req.body.email || null
  });

  res.redirect("/contatos");
}

export async function editarContatoController(req: Request, res: Response) {
  const usuario = (req.session as any).usuario;

  await atualizarContato({
    id_contato: Number(req.body.id_contato),
    id_usuario: usuario.id,
    nome: req.body.nome,
    sobrenome: req.body.sobrenome || null,
    telefone: req.body.telefone || null,
    email: req.body.email || null
  });

  res.redirect("/contatos");
}

export async function excluirContatoController(req: Request, res: Response) {
  const usuario = (req.session as any).usuario;
  const { id } = req.params;

  await excluirContato(Number(id), usuario.id);

  res.redirect("/contatos");
}
