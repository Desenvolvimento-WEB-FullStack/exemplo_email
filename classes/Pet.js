class Pet {
  constructor(atributos) {
    this.nome = atributos.nome;
    this.salario = atributos.salario;
  }
}

const pet = new Pet(dados.nome, dados.salario);

const dados = request.body;

const pet = new Pet({ salario: dados.salario, nome: dados.nome });
