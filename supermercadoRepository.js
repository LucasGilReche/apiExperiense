import { conection } from "./conection.js";

// ENDPOINT GET
export async function listarProdutosSupermercado() {
  const comando = `
    SELECT *
      FROM tb_supermercado;
  `

  const [registros] = await conection.query(comando);
  return registros;
}

// ENDPOINT POST
export async function inserirProdutoSupermercado(novoProduto) {
  const comando = `
    INSERT INTO tb_supermercado (
      nm_supermercado,
      nm_produto,
      ds_categoria,
      ds_marca,
      nr_quantidade,
      vl_valor,
      dt_fabricacao,
      dt_validade,
      bt_promocao,
      qtd_desconto
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
  `;

  const [info] = await conection.query(comando, [
    novoProduto.supermercado,
    novoProduto.produto,
    novoProduto.categoria,
    novoProduto.marca,
    novoProduto.quantidade,
    novoProduto.valor,
    novoProduto.fabricacao,
    novoProduto.validade,
    novoProduto.promocao,
    novoProduto.desconto
  ]);

  return info.insertId;
}
