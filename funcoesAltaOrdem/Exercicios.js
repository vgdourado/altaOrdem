
// =============================================================
// EXERCÍCIO 1 - TRANSFORMAÇÃO E MAPEAMENTO (MAP)
// =============================================================

// 1.1 Desconto de produtos
const precos = [10.0, 20.0, 50.0, 100.0];

const comDesconto = precos.map(x => x * 0.85);

// 1.2 Formatação de nomes
const usuarios = ['ana', 'paulo', 'lucas'];

const nomes = usuarios.map(x => x.toUpperCase());

// 1.3 Mapeamento de idades
const idades = [15, 18, 21, 30];

const maioridade = idades.map(x => x >= 18);


// =============================================================
// EXERCÍCIO 2 - SELEÇÃO E FILTRO (FILTER)
// =============================================================

// 2.1 Aprovação de alunos
const notas = [4.5, 7.0, 8.5, 5.0, 6.5, 3.0];

const aprovados = notas.filter(x => x >= 6.0);

// 2.2 Filtro de palavras
const linguagens = ['JavaScript', 'C', 'Python', 'Go', 'Java'];

const linguagensMaiores = linguagens.filter(x => x.length > 4);

// 2.3 Números ímpares
const numeros = [12, 17, 20, 25, 33, 40];

const numerosImpares = numeros.filter(x => x % 2 !== 0);


// =============================================================
// EXERCÍCIO 3 - AGREGAÇÃO E ACUMULAÇÃO (REDUCE)
// =============================================================

// 3.1 Cálculo de média
const vendas = [120, 250, 300, 80];

const total = vendas.reduce((x, y) => x + y, 0);

const media = total / vendas.length;

// 3.2 Tratamento de array vazio
const carrinhoVazio = [];

const soma = carrinhoVazio.reduce((x, y) => x + y, 0);

// 3.3 Fatorial simples
const fatores = [1, 2, 3, 4, 5];

const fatorial = fatores.reduce((x, y) => x * y, 1);


// =============================================================
// EXERCÍCIO 4 - ORDENAÇÃO (SORT)
// =============================================================

// 4.1 Ordenação numérica
const pontuacoes = [40, 100, 1, 5, 25, 10];

// Ordenação padrão
const ordem = [...pontuacoes].sort();

// Ordenação numérica crescente
const crescente = [...pontuacoes].sort((x, y) => x - y);

// 2. Ordenação por comprimento decrescente
const cidades = ['Cuiabá', 'Rondonópolis', 'Sinop', 'Várzea Grande'];

const cidadesOrdem = [...cidades].sort((x, y) => y.length - x.length);


// =============================================================
// EXERCÍCIO 5 - DESAFIO DE ENCADEAMENTO (CHAINING)
// =============================================================

const dados = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const resultado = dados
.filter(x => x % 2 === 0)
.map(x => x * x)
.reduce((x, y) => x + y, 0);
