// Carrinho de compras interativo

// Seleciona os elementos do DOM
const decreaseBtn = document.getElementById('decrease'); // Botão para diminuir a quantidade
const increaseBtn = document.getElementById('increase'); // Botão para aumentar a quantidade
const quantitySpan = document.getElementById('quantity'); // Exibe a quantidade atual
const priceSpan = document.getElementById('price'); // Exibe o preço do produto
const totalSpan = document.getElementById('total'); // Exibe o valor total
const subtotalSpan = document.getElementById('subtotal'); // Exibe o valor do subtotal
const removeBtn = document.getElementById('remove'); // Botão para remover o item do carrinho
const botao = document.getElementById('continuabtn'); // Botão para continuar a compra

// Variáveis de controle
let quantity = 1; // Quantidade inicial do produto
const price = 17.99; // Preço unitário do produto

// Atualiza os valores exibidos (quantidade, preço e total)
function updateTotal() {
    const valor = `R$ ${(price * quantity).toFixed(2).replace('.', ',')}`;
    totalSpan.textContent = valor; // Atualiza o total
    subtotalSpan.textContent = valor; // Atualiza o subtotal
    priceSpan.textContent = (price * quantity).toFixed(2).replace('.', ','); // Atualiza o preço
    quantitySpan.textContent = quantity; // Atualiza a quantidade
}

// Evento para diminuir a quantidade
decreaseBtn.addEventListener('click', () => {
    if (quantity > 1) {
        quantity--;
        updateTotal();
    }
});

// Evento para aumentar a quantidade
increaseBtn.addEventListener('click', () => {
    quantity++;
    updateTotal();
});

// Evento para remover o item do carrinho
removeBtn.addEventListener('click', () => {
    document.querySelector('.cart-item').remove(); // Remove o item do DOM
    totalSpan.textContent = 'R$ 0,00'; // Zera o total
});

// Evento para finalizar a compra e ir para a página de confirmação
botao.addEventListener('click', () => {
    window.location.href = '../Confirmacao/index.html';
});

// Inicializa os valores na tela
updateTotal();

document.addEventListener('DOMContentLoaded', function() {
  const btnContinuar = document.querySelector('.continue-btn');
  const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
  if (!carrinho.length) {
    btnContinuar.disabled = true;
    btnContinuar.classList.add('disabled');
  } else {
    btnContinuar.disabled = false;
    btnContinuar.classList.remove('disabled');
  }
});
