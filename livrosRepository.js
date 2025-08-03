import { conection } from './conection.js';

// ENDPOINT GET
export async function listarTabelaLivros() {
  const comando = `
    SELECT *
      FROM livros;
  `;

  const [registros] = await conection.query(comando);
  return registros;
}

// ENDPOINT POST
export async function inserirLivro(novoLivro) {
  const comando = `
    INSERT INTO livros (nm_livro, autor, ano_publicacao, genero, estoque)
      VALUES (?, ?, ?, ?, ?);
  `;

  const [info] = await conection.query(comando, [
    novoLivro.nome,
    novoLivro.autor,
    novoLivro.ano,
    novoLivro.genero,
    novoLivro.estoque
  ]);

  return info.insertId;
}
