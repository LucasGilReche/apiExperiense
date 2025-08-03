import { conection } from './conection.js';

// ENDPOINT GET
export async function listarTabelaFuncionarios() {
  const comando = `
    SELECT *
      FROM tb_funcionarios;
  `;

  const [registros] = await conection.query(comando);
  return registros;
}

// ENDPOINT POST
export async function inserirFuncionario(novoFuncionario) {
  const comando = `
    INSERT INTO tb_funcionarios (nm_funcionario, ds_cargo, dt_admissao, salario, bt_ativo)
      VALUES (?, ?, ?, ?, ?);
  `;

  const [info] = await conection.query(comando, [
    novoFuncionario.nome,
    novoFuncionario.cargo,
    novoFuncionario.admissao,
    novoFuncionario.salario,
    novoFuncionario.ativo
  ]);

  return info.insertId;
}
