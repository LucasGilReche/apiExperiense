import { conection } from "./conection.js";

// ENDPOINT GET
export async function listarTabelaPacientes() {
  const comando = `
    SELECT *
      FROM tb_paciente;
  `

  const [registros] = await conection.query(comando)
  return registros;
}

// ENDPOINT POST
export async function inserirPaciente(novoPaciente) {
  const comando = `
    INSERT INTO tb_paciente (nm_paciente, nr_idade, ds_genero, ds_endereco, nr_telefone, ds_diagnostico, bt_internado)
               values (?, ?, ?, ?, ?, ?, ?);
  `

  const [info] = await conection.query(comando, [
    novoPaciente.nome,
    novoPaciente.idade,
    novoPaciente.genero,
    novoPaciente.endereco,
    novoPaciente.telefone,
    novoPaciente.diagnostico,
    novoPaciente.internado
  ]);

  return info.insertId;
}
