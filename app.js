class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd;
        this.numero = numero;
    }
}

class Endereco {
    constructor(estado, cidade, rua, numero) {
        this.estado = estado;
        this.cidade = cidade;
        this.rua = rua;
        this.numero = numero;
    }
}

class Cliente {
    #cpf 
    constructor(nome, cpf, endereco) {
        this.nome = nome;
        this.#cpf = cpf;
        this.endereco = endereco;
        this.telefones = new Set();
    }
    
    get cpf() { return this.#cpf;}

    get nomeUpper() { return this.nome.toUpperCase(); }

    adicionarTelefone(tel) {
        this.telefones.add(tel);
    }
}

class Empresa {
    #cnpj
    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
        this.razaoSocial = razaoSocial;
        this.nomeFantasia = nomeFantasia;
        this.#cnpj = cnpj;
        this.endereco = endereco;
        this.clientes = new Set();
        this.telefones = new Set();
    }

    get cnpj() { return this.#cnpj; }

    adicionarCliente(c) { this.clientes.add(c); }
    adicionarTelefone(t) { this.telefones.add(t); }

    detalhe() {
        let output = `Razão Social: ${this.razaoSocial}\n`;
        output += `Nome fantasia: ${this.nomeFantasia}\n`;
        
        this.clientes.forEach(cli => {
            output += `Nome: ${cli.nome}\n`;
            output += `Estado: ${cli.endereco.estado} cidade: ${cli.endereco.cidade} rua: ${cli.endereco.rua} numero: ${cli.endereco.numero}\n`;
            
            cli.telefones.forEach(tel => {
                output += `ddd: ${tel.ddd} numero: ${tel.numero}\n`;
            });
        });
        
        return output;
    }
}


const endSede = new Endereco('PR', 'Curitiba', 'Rua das Araucárias', '200');
const empresaGen = new Empresa('Serviços Gerais S.A.', 'Super Serviços', '99.888.777/0001-66', endSede);

const listaNomes = ['Ana', 'Beto', 'Carla', 'Daniel', 'Eliana'];

listaNomes.forEach((nome, index) => {
    let end = new Endereco('PR', 'Curitiba', 'Rua XV', `${10 + index}`);
    let cli = new Cliente(nome, `000.000.000-0${index}`, end);
    
    cli.adicionarTelefone(new Telefone('41', `99999-000${index}`));
    cli.adicionarTelefone(new Telefone('41', `98888-000${index}`));
    
    empresaGen.adicionarCliente(cli);
});

console.log(empresaGen.detalhe());