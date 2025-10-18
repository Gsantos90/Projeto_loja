
function formatarPreco(preco) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(preco);
}

function carregarDetalhesPedido() {
    const pedido = JSON.parse(localStorage.getItem('ultimoPedido'));

    document.getElementById('numeroPedido').textContent = pedido.numero;
    document.getElementById('dataPedido').textContent = pedido.data;

    const itensContainer = document.getElementById('itensPedido');
    let htmlItens = '';
    if (pedido.itens && pedido.itens.length > 0) {
        pedido.itens.forEach(item => {
            const subtotal = item.preco * item.quantidade;

            htmlItens += `
                        <div class="item-compra">
                            <div class="infos-produto">
                                <img src="${item.imagem}" alt="${item.nome}" class="img-produto">
                                <div>
                                    <h4>${item.nome}</h4>
                                    <p>Quantidade: ${item.quantidade}</p>
                                </div>
                            </div>
                            <p>${formatarPreco(subtotal)}</p>
                        </div>
                    `;
        });
    }

    itensContainer.innerHTML = htmlItens;

    const subtotal = pedido.itens.reduce((total, item) => total + (item.preco * item.quantidade), 0);
    const frete = 15;
    const total = subtotal + frete;

    document.getElementById('subtotal').textContent = formatarPreco(subtotal);
    document.getElementById('frete').textContent = formatarPreco(frete);
    document.getElementById('total').textContent = formatarPreco(total);

    const usuarios = JSON.parse(localStorage.getItem('usuarios'));
    const pessoa = usuarios[usuarios.length - 1].nome;
    document.getElementById('infoEntrega').innerHTML = `
                <p><strong>${pessoa}</strong></p>
                <p>Rua Ipê, 100</p>
                <p>Batel, Guarapuava-PR</p>
                <p>CEP: 85015000</p>
                <p>Telefone: (42) 99101-0101</p>
                <p>Previsão de entrega: 5-7 dias úteis</p>
            `;

    document.getElementById('infoPagamento').innerHTML = `
                <p>Método de pagamento: <strong>Cartão de Crédito</strong></p>
                <div class="d-flex align-items-center gap-2 mb-2">
                    <img src="https://www.mastercard.com.br/content/dam/dxp/favicon/mastercardfavicon.ico" 
                         alt="Mastercard">
                    <span>Mastercard</span>
                </div>
                <p>Cartão terminado em **** 0101</p>
                <p>Status: <span class="badge bg-success">Aprovado</span></p>
                <p>Valor: ${formatarPreco(total)}</p>
            `;
}

document.addEventListener('DOMContentLoaded', function () {
    carregarDetalhesPedido();
});