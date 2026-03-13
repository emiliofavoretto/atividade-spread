// atividade 1
const numeros = [1, 2, 3];
let copiarNumero = [...numeros,4,5];

console.log(copiarNumero)

// atividade 2
const frutas = ["Maçã", "Banana"];
let novalista = [...frutas, "Laranja"];

console.log(novalista);

//atividade 3
const cores = ["Azul", "Verde"]
let novacor = ["vermelho", ...cores];

console.log(novacor);

//atividade 4
const frontend = ["HTML", "CSS"];
const backend = ["Node", "SQL"];

let dev = [...frontend,...backend];

console.log(dev);

//atividade 5
const alunos = ["Ana", "Carlos", "Marina"];
let novoaluno = [...alunos, "João"];

console.log(novoaluno)

//atividade 6
const tarefas = ["Estudar", "Treinar"];
let listadetarefas = [...tarefas, "ler livro"];

console.log(listadetarefas);

//atividade 7
const aluno = {
 nome: "Lucas",
 idade: 17
}

let alunoAtualizado = {
    ...aluno,
    curso:"Desenvolvimento de sistemas"
}

console.log(alunoAtualizado);

//atividade 8
const produto = {
 nome: "Notebook",
 preco: 3000
}

let atualizarpreco = {
    ...produto,
    preco: 3500
}
console.log(atualizarpreco);

//atividade 9
const tarefas1 = [];

let tarefas2 = [...tarefas1, "Estudar JS", "Fazer exercício", "Dormir cedo"];

console.log(tarefas2);

//atividade 10
const compras = ["Arroz", "Feijão"];

let atualizarcompras = [...compras, "Macarrão", "Leite", "Ovos"];

console.log(atualizarcompras);