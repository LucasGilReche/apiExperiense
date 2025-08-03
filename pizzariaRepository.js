import { conection } from './conection.js';

// ENDPOINT GET
export async function listarTabelaPizzas() {
  const comando = `
    SELECT *
      FROM tb_pizzaria;
  `;

  const [registros] = await conection.query(comando);
  return registros;
}

// ENDPOINT POST
export async function inserirPizza(novaPizza) {
  const comando = `
    INSERT INTO tb_pizzaria (nm_sabor, ds_tamanho, vl_valor, bt_borda_recheada, ds_ingredientes)
               VALUES (?, ?, ?, ?, ?);
  `;

  const [info] = await conection.query(comando, [
    novaPizza.sabor,
    novaPizza.tamanho,
    novaPizza.valor,
    novaPizza.bordaRecheada,
    novaPizza.ingredientes
  ]);

  return info.insertId;
}
