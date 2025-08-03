import { inserirDestino, listarTabelaDestinos } from './destinoRepository.js';
import { listarTabelaPacientes, inserirPaciente } from './pacienteRepository.js';
import { listarProdutosSupermercado, inserirProdutoSupermercado } from './supermercadoRepository.js';
import { listarTabelaTenis, inserirTenis } from './marcaTenisRepository.js';
import { listarTabelaMaterias, inserirMateria } from './materiasRepository.js';
import { listarTabelaFilmes, inserirFilme } from './filmesRepository.js';
import { listarTabelaJogos, inserirJogo } from './jogosRepository.js';
import { listarTabelaPizzas, inserirPizza } from './pizzariaRepository.js';
import { listarTabelaFuncionarios, inserirFuncionario } from './funcionariosRepository.js';
import { listarTabelaLivros, inserirLivro } from './livrosRepository.js';


import express from 'express'
const api = express();
api.use(express.json());



// TABELA PACIENTE 1

api.get('/tb_paciente', async (req, resp) => {
    let registros = await listarTabelaPacientes();
    resp.send(registros);
});

api.post ('/tb_paciente', async (req, resp) => {
    let novoPaciente = req.body;

    let id = await inserirPaciente(novoPaciente);
    resp.send({ novoId: id});
})



// TABELA DESTINOS 2

api.get('/tb_destinos', async (req, resp) => {
    let registros = await listarTabelaDestinos();
    resp.send(registros);
});

api.post ('/tb_destinos', async (req, resp) => {
    let novoDestino = req.body;

    let id = await inserirDestino(novoDestino);
    resp.send({novoId: id});
})



// TABELA SUPERMERCADO 3

api.get('/tb_supermercado', async (req, resp) => {
    let registros = await listarProdutosSupermercado();
    resp.send(registros);
});

api.post('/tb_supermercado', async (req, resp) => {
    let novoProduto = req.body;

    let id = await inserirProdutoSupermercado(novoProduto);
    resp.send({ novoId: id });
});



// TABELA MARCAS 4

api.get('/marcas', async (req, resp) => {
    let registros = await listarTabelaTenis();
    resp.send(registros);
});

api.post('/marcas', async (req, resp) => {
    let novoTenis = req.body;

    let id = await inserirTenis(novoTenis);
    resp.send({ novoId: id });
});



// TABELA MATERIAS 5

api.get('/materiasEscolares', async (req, resp) => {
    let registros = await listarTabelaMaterias();
    resp.send(registros);
});

api.post('/materiasEscolares', async (req, resp) => {
    let novaMateria = req.body;

    let id = await inserirMateria(novaMateria);
    resp.send({ novoId: id });
});



// TABELA FILMES 6

api.get('/filmes', async (req, resp) => {
    let registros = await listarTabelaFilmes();
    resp.send(registros);
});

api.post('/filmes', async (req, resp) => {
    let novoFilme = req.body;

    let id = await inserirFilme(novoFilme);
    resp.send({ novoId: id });
});



// TABELA JOGOS ELETRÔNICOS 7

api.get('/tb_jogos', async (req, resp) => {
  let registros = await listarTabelaJogos();
  resp.send(registros);
});

api.post('/tb_jogos', async (req, resp) => {
  let novoJogo = req.body;

  let id = await inserirJogo(novoJogo);
  resp.send({ novoId: id });
});



// TABELA PIZZARIA 8

api.get('/tb_pizzaria', async (req, resp) => {
  let registros = await listarTabelaPizzas();
  resp.send(registros);
});

api.post('/tb_pizzaria', async (req, resp) => {
  let novaPizza = req.body;

  let id = await inserirPizza(novaPizza);
  resp.send({ novoId: id });
});



// TABELA FUNCIONÁRIOS 9

api.get('/tb_funcionarios', async (req, resp) => {
  let registros = await listarTabelaFuncionarios();
  resp.send(registros);
});

api.post('/tb_funcionarios', async (req, resp) => {
  let novoFuncionario = req.body;

  let id = await inserirFuncionario(novoFuncionario);
  resp.send({ novoId: id });
});

// TABELA LIVROS 10

api.get('/livros', async (req, resp) => {
  let registros = await listarTabelaLivros();
  resp.send(registros);
});

api.post('/livros', async (req, resp) => {
  let novoLivro = req.body;

  let id = await inserirLivro(novoLivro);
  resp.send({ novoId: id });
});


// PORTA PARA PESQUISAS

api.listen(5010, () => console.log('API subiu com sucesso!'));