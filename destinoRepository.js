import { conection } from "./conection.js";

// ENDPOINT GET
export async function listarTabelaDestinos() {
  const comando = `
    SELECT *
      FROM tb_destinos;
  `

  const [registros] = await conection.query(comando)
  return registros;
}

// ENDPOINT POST
export async function inserirDestino(novoDestino) {
  const comando = `

        insert into tb_destinos (nm_destino, dt_viagem, tipo_transporte, custo, duracao_dias, atividades)
                            values (?, ?, ?, ?, ?, ?)
  `
  const [info] = await conection.query(comando, [
    novoDestino.destino,
    novoDestino.dataViagem,
    novoDestino.transporte,
    novoDestino.custo,
    novoDestino.dias,
    novoDestino.atividades
  ]);

  return info.insertId;
}