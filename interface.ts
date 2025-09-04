interface ILivro {
    isbn: number;
    titulo: string;
    ano: number;
    preco: number;
    autor: string;
    editora: string;
    estoque: number;
    exibirDetalhes(): void;
}

class LivroFisico implements ILivro {
    isbn: number;
    titulo: string;
    ano: number;
    preco: number;
    autor: string;
    editora: string;
    estoque: number;

    constructor(isbn: number, titulo: string, ano: number, preco: number, autor: string, editora: string, estoque: number) {
        this.isbn = isbn;
        this.titulo = titulo;
        this.ano = ano;
        this.preco = preco;
        this.autor = autor;
        this.editora = editora;
        this.estoque = estoque;
    }

    exibirDetalhes(): void {
        console.log(`Livro:`);
        console.log(`ISBN: ${this.isbn}`);
        console.log(`Título: ${this.titulo}`);
        console.log(`Ano: ${this.ano}`);
        console.log(`Preço: ${this.preco}`);
        console.log(`Autor: ${this.autor}`);
        console.log(`Editora: ${this.editora}`);
        console.log(`Estoque: ${this.estoque}`);
    }
}

class Ebook implements ILivro {
    isbn: number;
    titulo: string;
    ano: number;
    preco: number;
    autor: string;
    editora: string;
    estoque: number;
    tamanhoArquivo: number;

    constructor(isbn: number, titulo: string, ano: number, preco: number, autor: string, editora: string, estoque: number, tamanhoArquivo: number) {
        this.isbn = isbn;
        this.titulo = titulo;
        this.ano = ano;
        this.preco = preco;
        this.autor = autor;
        this.editora = editora;
        this.estoque = estoque;
        this.tamanhoArquivo = tamanhoArquivo;
    }

    exibirDetalhes(): void {
        console.log(`Livro:`);
        console.log(`ISBN: ${this.isbn}`);
        console.log(`Título: ${this.titulo}`);
        console.log(`Ano: ${this.ano}`);
        console.log(`Preço: ${this.preco}`);
        console.log(`Autor: ${this.autor}`);
        console.log(`Editora: ${this.editora}`);
        console.log(`Estoque: ${this.estoque}`);
        console.log(`Tamanho do arquivo: ${this.tamanhoArquivo}`);
    }
}

class Livraria {
    private livros: ILivro[] = [];
    private totalLivros: number = 0;

    adicionarLivro(livro: ILivro): void {
        let livroCadastrado = false;
        for (let i = 0; i < this.totalLivros; i++) {
            if (this.livros[i].isbn === livro.isbn) {
                console.log(`O livro já está cadastrado na loja`);
                livroCadastrado = true;
            }
        }
        if (livroCadastrado = false) {
            this.livros[this.totalLivros] = livro;
            this.totalLivros++;
            console.log(`O livro foi cadastrado`);
        }
    }

    excluirLivro(isbn: number): void {
        let livroCadastrado = false;
        for (let i = 0; i < this.totalLivros; i++) {
            if (this.livros[i].isbn === isbn) {
                livroCadastrado = true;
                console.log(`O livro foi excluído`);
                this.livros[i] = this.livros[this.totalLivros - 1];
                this.totalLivros--;
            }
        }
        if (livroCadastrado = false) {
            console.log(`O livro não está cadastrado`);
        }
    }

    venderLivro(isbn: number): void {
        let livroCadastrado = false;
        for (let i = 0; i < this.totalLivros; i++) {
            if (this.livros[i].isbn === isbn) {
                livroCadastrado = true;
                if (this.livros[i].estoque > 0) {
                    this.livros[i].estoque -= 1;
                    console.log(`O exemplar do livro foi vendido`);
                } else {
                    console.log(`Não há esse livro disponível para venda`);
                }
            }
        }
        if (livroCadastrado = false) {
            console.log(`O livro não está cadastrado`);
        }
    }

    listarLivros(): void {
        for (let i = 0; i < this.totalLivros; i++) {
            this.livros[i].exibirDetalhes();
        }
    }
}

const livraria = new Livraria();

const l1 = new LivroFisico(1, "O Pequeno Príncipe", 1943, 20, "Antoine de Saint-Exupéry", "Principis", 2);
const l2 = new Ebook(2, "A Hora da Estrela", 2008, 30, "Clarice Lispector", "Rocco Digital", 2, 10);

livraria.adicionarLivro(l1);
livraria.adicionarLivro(l2);
livraria.listarLivros();
livraria.venderLivro(3);
livraria.excluirLivro(2);
livraria.listarLivros();