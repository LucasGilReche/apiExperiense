import { conection } from "./conection.js";

// ENDPOINT GET
export async function listarTabelaTenis() {
  const comando = `
    SELECT *
      FROM marcas;
  `;

  const [registros] = await conection.query(comando);
  return registros;
}

// ENDPOINT POST
export async function inserirTenis(novoTenis) {
  const comando = `
    INSERT INTO marcas (nm_marca, nm_modelo, vl_preco, ds_categoria, nr_estoque)
               VALUES (?, ?, ?, ?, ?);
  `;

  const [info] = await conection.query(comando, [
    novoTenis.marca,
    novoTenis.modelo,
    novoTenis.preco,
    novoTenis.categoria,
    novoTenis.estoque
  ]);

  return info.insertId;
}
