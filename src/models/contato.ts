import { connection } from "../infra/connection";

export type Contato = {
  id_contato?: number;
  id_usuario: number;
  nome: string;
  sobrenome?: string | null;
  telefone?: string | null;
  email?: string | null;
};

export async function listarContatos(id_usuario: number) {
  const result = await connection.query(
    "SELECT * FROM contato WHERE id_usuario = $1 ORDER BY id_contato DESC",
    [id_usuario]
  );
  return result.rows;
}

export async function inserirContato(data: Contato) {
  await connection.query(
    "INSERT INTO contato (id_usuario, nome, sobrenome, telefone, email) VALUES ($1,$2,$3,$4,$5)",
    [data.id_usuario, data.nome, data.sobrenome, data.telefone, data.email]
  );
}

export async function atualizarContato(data: Contato) {
  await connection.query(
    "UPDATE contato SET nome=$1, sobrenome=$2, telefone=$3, email=$4 WHERE id_contato=$5 AND id_usuario=$6",
    [data.nome, data.sobrenome, data.telefone, data.email, data.id_contato, data.id_usuario]
  );
}

export async function excluirContato(id_contato: number, id_usuario: number) {
  await connection.query(
    "DELETE FROM contato WHERE id_contato=$1 AND id_usuario=$2",
    [id_contato, id_usuario]
  );
}
