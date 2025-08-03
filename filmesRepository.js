import { conection } from "./conection.js";

// ENDPOINT GET
export async function listarTabelaFilmes() {
  const comando = `
    SELECT *
      FROM tb_filmes;
  `;

  const [registros] = await conection.query(comando);
  return registros;
}

// ENDPOINT POST
export async function inserirFilme(novoFilme) {
  const comando = `
    INSERT INTO tb_filmes (nm_filme, ds_genero, dt_lancamento, vl_ingresso, bt_disponivel)
              VALUES (?, ?, ?, ?, ?);
  `;

  const [info] = await conection.query(comando, [
    novoFilme.nome,
    novoFilme.genero,
    novoFilme.lancamento,
    novoFilme.ingresso,
    novoFilme.disponivel
  ]);

  return info.insertId;
}
