import { connection } from "../infra/connection";

export async function buscarEmail(email: string) {
  const result = await connection.query(
    "SELECT * FROM usuario WHERE email = $1",
    [email]
  );
  return result.rows[0];
}

export async function inserirUsuario(data: { nome: string; email: string; senha: string }) {
  await connection.query(
    "INSERT INTO usuario (nome, email, senha) VALUES ($1,$2,$3)",
    [data.nome, data.email, data.senha]
  );
}
