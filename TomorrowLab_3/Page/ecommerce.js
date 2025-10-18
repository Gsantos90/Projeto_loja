let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

function verificarUsuario(url) {
    // verificando se existe algum usuario no local storage
    const usuarios = localStorage.getItem('usuarios');
    
    if (usuarios) {
        // Se existe usuário, redireciona para a pg desejada
        window.location.href = url;
    } else {
        // Se não existe nenhum usuário, exibe alerta
        alert('Por favor, faça login ou cadastre-se.');
    }
}

// array contendo o catálogo de produtos

const produtos = [
    {
        id: 1,
        nome: "Meia Anti-gravidade",
        descricao: "Te deixa flutuar “1 centímetro do chão para aliviar a pressão nos pés”.",
        precoOriginal: 129.00,
        precoPromocional: 128.99,
        imagem: "/TomorrowLab_3/Page/Produtos/img/Meia_antigravidade.png",
        temDesconto: true
    },
    {
        id: 2,
        nome: "Caneta que Corrige a Vida",
        descricao: "Ao escrever, promete corrigir erros do passado.",
        precoOriginal: 99.00,
        precoPromocional: 98.99,
        imagem: "/TomorrowLab_3/Page/Produtos/img/Caneta_corrigevida.png",
        temDesconto: true
    },
    {
        id: 3,
        nome: "Teclado que Escreve Emoções",
        descricao: "Cada tecla transmite sua emoção para o computador.",
        precoOriginal: null,
        precoPromocional: 78.99,
        imagem: "/TomorrowLab_3/Page/Produtos/img/Teclado_Emoções.png",
        temDesconto: false
    },
    {
        id: 4,
        nome: "Cafeteira Telepática",
        descricao: "“Lê sua mente e prepara o café exatamente do jeito que você quer.”",
        precoOriginal: 199.00,
        precoPromocional: 198.99,
        imagem: "/TomorrowLab_3/Page/Produtos/img/Cafeteira_Telepática.png",
        temDesconto: true
    },
    {
        id: 5,
        nome: "Óculos Anti-Reunião",
        descricao: "Supostamente bloqueia todas as reuniões chatas no Zoom.",
        precoOriginal: null,
        precoPromocional: 99.99,
        imagem: "/TomorrowLab_3/Page/Produtos/img/Óculos_anti-reunião.png",
        temDesconto: false
    },
    {
        id: 6,
        nome: "Relógio que Volta no Tempo (ou tenta)",
        descricao: "Permite “desfazer decisões ruins”, como mandar e-mail errado ou aceitar reunião inútil.",
        precoOriginal: null,
        precoPromocional: 108.90,
        imagem: "/TomorrowLab_3/Page/Produtos/img/Relogio_tempo.png",
        temDesconto: false
    }
];

// formatar preço para reais
function formatarPreco(preco) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(preco);
}

// criando cards dinamicos para os produtos
function criarCardProduto(produto) {
    return `
        <div class="item">
            <div class="produto-img">
                <img src="${produto.imagem}" alt="${produto.nome}">
            </div>
            <div class="conteudo">
                <h3 class="produto-nome">${produto.nome}</h3>
                <p class="descricao">${produto.descricao}</p>
                ${produto.temDesconto ?
            `<p class="mb-0"><strong>DE:</strong> <del>${formatarPreco(produto.precoOriginal)}</del></p>` :
            ''
        }
                <p><strong>POR:</strong> ${formatarPreco(produto.precoPromocional)}</p>
                <button class="btn btn-success btn-adicionar-carrinho" 
                        data-product-id="${produto.id}"
                        data-product-name="${produto.nome}"
                        data-product-price="${produto.precoPromocional}"
                        data-product-image="${produto.imagem}">
                    Adicionar ao carrinho
                </button>
            </div>
        </div>
    `;
}

// renderizando produtos na página
function renderizarProdutos() {
    const container = document.getElementById('produtosContainer');
    container.innerHTML = '';

    produtos.forEach(produto => {
        container.innerHTML += criarCardProduto(produto);
    });
    adicionarEventListenersProdutos();
}

// adicionando evento de clique aos botões de compra
function adicionarEventListenersProdutos() {
    const botoes = document.querySelectorAll('.btn-adicionar-carrinho');

    botoes.forEach(botao => {
        botao.addEventListener('click', function (e) {
            e.preventDefault();

            const productId = this.getAttribute('data-product-id');
            const productName = this.getAttribute('data-product-name');
            const productPrice = parseFloat(this.getAttribute('data-product-price'));
            const productImage = this.getAttribute('data-product-image');

            adicionarAoCarrinho(productId, productName, productPrice, productImage);
            // Redireciona para a tela do carrinho após adicionar
            window.location.href = 'http://127.0.0.1:5500/TomorrowLab_3/Page/Carrinho/Index.html';
        });
    });
}

// função para adicionar produtos ao carrinho
function adicionarAoCarrinho(id, nome, preco, imagem) {
    const produtoExistente = carrinho.find(item => item.id === parseInt(id));
    if (produtoExistente) {
        produtoExistente.quantidade += 1;
    } else {
        const novoItem = {
            id: parseInt(id),
            nome: nome,
            preco: parseFloat(preco),
            imagem: imagem,
            quantidade: 1
        };
        carrinho.push(novoItem);
        alert(`${nome} adicionado ao carrinho!`);
    }

    salvarCarrinho();
}

// salva o carrinho em json no local storage
function salvarCarrinho() {
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
}

// carrega o carrinho na pagina do carrinho
function carregarCarrinho() {
    const carrinhoContainer = document.getElementById('carrinhoContainer');

    if (carrinho.length === 0) {
        carrinhoContainer.innerHTML = `
            <div class="carrinho-vazio">
                <i class="fas fa-shopping-cart"></i>
                <h3>Seu carrinho está vazio</h3>
            </div>
        `;

        const subtotalElement = document.querySelector('.summary-info .subtotal span');
        const totalElement = document.getElementById('Total');

        if (subtotalElement) {
            subtotalElement.textContent = formatarPreco(0);
        }

        if (totalElement) {
            totalElement.textContent = formatarPreco(0);
        }
        return;
    }

    let html = `
    `;

    carrinho.forEach((item, index) => {
        const subtotal = item.preco * item.quantidade;
        html += `
            <div class="cart-row cart-item" data-index="${index}">
                <div class="cart-produto">
                    <img src="${item.imagem}" alt="${item.nome}" class="product-img">
                    <div class="product-details">
                        <p class="product-title">${item.nome}</p>
                        <small class="text-muted">${formatarPreco(item.preco)} cada</small>
                    </div>
                </div>
                <div class="cart-quantidade">
                    <div class="product-qty">
                        <button class="qty-btn btn-diminuir" data-index="${index}">-</button>
                        <span class="quantidade-value">${item.quantidade}</span>
                        <button class="qty-btn btn-aumentar" data-index="${index}">+</button>
                    </div>
                </div>
                <div class="cart-preco">
                    <div class="product-price">${formatarPreco(subtotal)}</div>
                </div>
                <button class="remove-btn" data-index="${index}" title="Remover produto">&#10006;</button>
            </div>
        `;
    });

    carrinhoContainer.innerHTML = html;
    adicionarEventListenersCarrinho();
    atualizarResumoPedido();
}


// cria event listeners para os botões de aumentar, diminuir e remover na pagina do carrinho
function adicionarEventListenersCarrinho() {
    document.querySelectorAll('.btn-aumentar').forEach(btn => {
        btn.addEventListener('click', function () {
            const index = parseInt(this.getAttribute('data-index'));
            aumentarQuantidade(index);
        });
    });

    document.querySelectorAll('.btn-diminuir').forEach(btn => {
        btn.addEventListener('click', function () {
            const index = parseInt(this.getAttribute('data-index'));
            diminuirQuantidade(index);
        });
    });

    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const index = parseInt(this.getAttribute('data-index'));
            removerItem(index);
        });
    });
}
// metodos de aumentar e diminuir quantidade, remover item do carrinho
function aumentarQuantidade(index) {
    if (carrinho[index]) {
        carrinho[index].quantidade += 1;
        salvarCarrinho();
        carregarCarrinho();
    }
}

function diminuirQuantidade(index) {
    if (carrinho[index]) {
        if (carrinho[index].quantidade > 1) {
            carrinho[index].quantidade -= 1;
            salvarCarrinho();
            carregarCarrinho();
        } else {
            removerItem(index);
        }
    }
}

function removerItem(index) {
    if (carrinho[index]) {
        const produtoNome = carrinho[index].nome;
        if (confirm(`Deseja remover "${produtoNome}" do carrinho?`)) {
            carrinho.splice(index, 1);
            salvarCarrinho();
            carregarCarrinho();
        }
    }
}

// atualizar precos e frete no resumo do pedido
function atualizarResumoPedido() {
    const subtotal = carrinho.reduce((total, item) => total + (item.preco * item.quantidade), 0);
    const subtotalElement = document.querySelector('.summary-info .subtotal span');
    const freteElement = document.querySelector('.summary-info .frete span');
    const totalElement = document.querySelector('.summary-info .total span');

    if (subtotalElement) {
        subtotalElement.textContent = formatarPreco(subtotal);
    }

    if (freteElement) {
        freteElement.textContent = formatarPreco(15);
    }

    if (totalElement) {
        totalElement.textContent = formatarPreco(subtotal + 15);
    }
}

// finalizra a compra e redirecionar para a página de confirmação
function finalizarCompra() {
    if (carrinho.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }

    const subtotal = carrinho.reduce((total, item) => total + (item.preco * item.quantidade), 0);
    const frete = 15;
    const totalFinal = subtotal + frete;

    if (confirm(`Deseja confirmar a sua compra no valor total de ${formatarPreco(totalFinal)}?`)) {
        const numeroPedido = 'PED' + Math.floor(Math.random() * 1000000); // gera um número de pedido aleatório

        const pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
        const pedidoConfirmado = {
            numero: numeroPedido,
            itens: [...carrinho],
            total: totalFinal,
            data: new Date().toLocaleString('pt-BR'),
            status: 'confirmado'
        };
        pedidos.push(pedidoConfirmado);
        localStorage.setItem('ultimoPedido', JSON.stringify(pedidoConfirmado));
        localStorage.setItem('pedidos', JSON.stringify(pedidos));
        carrinho = [];
        salvarCarrinho();
        window.location.href = '/Confirmacao/index.html';
    }
}

document.addEventListener('DOMContentLoaded', function () {
    if (document.getElementById('produtosContainer')) {
        renderizarProdutos();
    }

    if (document.getElementById('carrinhoContainer')) {
        carregarCarrinho();
    }
});
