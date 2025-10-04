const alunos = [
    {nome: 'Rafael', nota: 9},
    {nome: 'Gabriel', nota: 5.5},
    {nome: 'Miguel', nota: 3},
    {nome: 'Daniel', nota: 7.5}
];

const alunosAprovados = alunos.filter(aprovado => aprovado.nota >= 6);

console.log(alunosAprovados)


