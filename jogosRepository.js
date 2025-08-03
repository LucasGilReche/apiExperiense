import { conection } from './conection.js';

// ENDPOINT GET
export async function listarTabelaJogos() {
  const comando = `
    SELECT *
      FROM tb_jogosEletronicos;
  `;

  const [registros] = await conection.query(comando);
  return registros;
}

// ENDPOINT POST
export async function inserirJogo(novoJogo) {
  const comando = `
    INSERT INTO tb_jogosEletronicos (nm_jogo, ds_plataforma, vl_preco, nr_classificacao, bt_multiplayer)
      VALUES (?, ?, ?, ?, ?);
  `;

  const [info] = await conection.query(comando, [
    novoJogo.nome,
    novoJogo.plataforma,
    novoJogo.preco,
    novoJogo.classificacao,
    novoJogo.multiplayer
  ]);

  return info.insertId;
}
