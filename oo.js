const alunos = [
    { nome: 'Santiago', nota: 10 },
    { nome: 'Gian', nota: 8 },
    { nome: 'Paula', nota: 5.5 },
    { nome: 'Ana', nota: 7 },
    { nome: 'Lukas', nota: 4 }
];

const filtrarAlunosAprovados = (listaDeAlunos) => {
    return listaDeAlunos.filter(aluno => aluno.nota >= 6);
};

const alunosAprovados = filtrarAlunosAprovados(alunos);

console.log(alunosAprovados);