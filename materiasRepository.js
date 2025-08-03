import { conection } from "./conection.js";

// ENDPOINT GET
export async function listarTabelaMaterias() {
  const comando = `
    SELECT *
      FROM materiasEscolares;
  `;

  const [registros] = await conection.query(comando);
  return registros;
}

// ENDPOINT POST
export async function inserirMateria(novaMateria) {
  const comando = `
    INSERT INTO materiasEscolares (nm_materia, nm_professor, ds_turno, nr_sala)
                      VALUES (?, ?, ?, ?);
  `;

  const [info] = await conection.query(comando, [
    novaMateria.materia,
    novaMateria.professor,
    novaMateria.turno,
    novaMateria.sala
  ]);

  return info.insertId;
}
