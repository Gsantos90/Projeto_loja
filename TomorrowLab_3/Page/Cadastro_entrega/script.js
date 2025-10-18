// Preencher nome e email do usuário logado em dados cadastrais
document.addEventListener('DOMContentLoaded', function() {
  // Supondo que o usuário logado esteja salvo no localStorage como 'usuarioLogado' (ajuste se necessário)
  const usuario = JSON.parse(localStorage.getItem('usuarioLogado'));
  if (usuario) {
    // Procura os campos de nome e email no primeiro formulário (dados cadastrais)
    const forms = document.querySelectorAll('.checkout-card form');
    if (forms.length > 0) {
      const nomeInput = Array.from(forms[0].querySelectorAll('input')).find(input => input.type === 'text' && input.previousElementSibling && input.previousElementSibling.textContent.trim().toLowerCase().startsWith('nome'));
      const emailInput = Array.from(forms[0].querySelectorAll('input')).find(input => input.type === 'email');
      if (nomeInput) nomeInput.value = usuario.nome || '';
      if (emailInput) emailInput.value = usuario.email || '';
    }
  }
});
// Preencher endereço automaticamente ao digitar o CEP usando ViaCEP
document.addEventListener('DOMContentLoaded', function() {
  // Seleciona o campo de CEP do formulário de endereço
  const forms = document.querySelectorAll('.checkout-card form');
  let cepInput, ruaInput, bairroInput, cidadeInput, estadoInput;
  forms.forEach(form => {
    const labels = form.querySelectorAll('label');
    labels.forEach(label => {
      if (label.textContent.trim().toLowerCase().startsWith('cep')) {
        cepInput = label.nextElementSibling;
      }
      if (label.textContent.trim().toLowerCase().startsWith('endereço')) {
        ruaInput = label.nextElementSibling;
      }
      if (label.textContent.trim().toLowerCase().startsWith('bairro')) {
        bairroInput = label.nextElementSibling;
      }
      if (label.textContent.trim().toLowerCase().startsWith('cidade')) {
        cidadeInput = label.nextElementSibling;
      }
      if (label.textContent.trim().toLowerCase().startsWith('estado')) {
        estadoInput = label.nextElementSibling;
      }
    });
  });
  if (cepInput) {
    cepInput.addEventListener('blur', function() {
      const cep = cepInput.value.replace(/\D/g, '');
      if (cep.length === 8) {
        fetch(`https://viacep.com.br/ws/${cep}/json/`)
          .then(response => response.json())
          .then(data => {
            if (!data.erro) {
              if (ruaInput) ruaInput.value = data.logradouro || '';
              if (bairroInput) bairroInput.value = data.bairro || '';
              if (cidadeInput) cidadeInput.value = data.localidade || '';
              if (estadoInput) estadoInput.value = data.uf || '';
            }
          });
      }
    });
  }
});
// Preencher resumo do pedido com todos os produtos do carrinho
document.addEventListener('DOMContentLoaded', function() {
  const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
  const resumoProdutos = document.getElementById('resumo-produtos');
  let subtotal = 0;
  resumoProdutos.innerHTML = '';
  carrinho.forEach(produto => {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'summary-produto';
    itemDiv.innerHTML = `
      <img src="${produto.imagem || ''}" alt="Produto" class="summary-produto-img">
      <div class="summary-produto-info">
        <span class="summary-produto-nome">${produto.nome || ''}</span><br>
        <span class="summary-produto-preco">R$ ${produto.preco.toFixed(2).replace('.', ',')}</span><br>
        <span class="summary-produto-qtd">Qtd: ${produto.quantidade || 1}</span>
      </div>
    `;
    resumoProdutos.appendChild(itemDiv);
    subtotal += produto.preco * (produto.quantidade || 1);
  });
  document.getElementById('resumo-subtotal').textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
  const entrega = 9.99;
  document.getElementById('resumo-total').textContent = `R$ ${(subtotal + entrega).toFixed(2).replace('.', ',')}`;
});


document.addEventListener('DOMContentLoaded', function() {
  // Show/hide credit card fields
  const pagamentoCartao = document.getElementById('pagamentoCartao');
  const pagamentoPix = document.getElementById('pagamentoPix');
  const cartaoCampos = document.getElementById('cartaoCampos');

  function toggleCartaoCampos() {
    if (pagamentoCartao.checked) {
      cartaoCampos.style.display = 'block';
    } else {
      cartaoCampos.style.display = 'none';
    }
  }

  pagamentoCartao.addEventListener('change', toggleCartaoCampos);
  pagamentoPix.addEventListener('change', toggleCartaoCampos);

  // Enable button only if all fields are filled
  const finalizarBtn = document.getElementById('finalizarCompra');
  const forms = document.querySelectorAll('.checkout-card form');

  function validateForms() {
    let allValid = true;
    forms.forEach(form => {
      const requiredFields = form.querySelectorAll('input[required]');
      requiredFields.forEach(input => {
        if (!input.value.trim()) {
          allValid = false;
        }
      });
      // If payment is card, check card fields
      if (form.parentElement.querySelector('input[type="radio"]:checked')?.value === 'cartao') {
        const cartaoInputs = cartaoCampos.querySelectorAll('input');
        cartaoInputs.forEach(input => {
          if (!input.value.trim()) {
            allValid = false;
          }
        });
      }
    });
    // Check if payment method is selected
    const pagamentoSelecionado = document.querySelector('input[name="pagamento"]:checked');
    if (!pagamentoSelecionado) {
      allValid = false;
    }
    finalizarBtn.disabled = !allValid;
  }

  // Endereço: desabilitar botão salvar se algum campo não estiver preenchido
  if (forms.length > 1) {
    const enderecoForm = forms[1];
    const enderecoSalvarBtn = enderecoForm.querySelector('.salvar-btn');
    function validateEnderecoForm() {
      let valid = true;
      enderecoForm.querySelectorAll('input[required]').forEach(input => {
        if (!input.value.trim()) {
          valid = false;
        }
      });
      enderecoSalvarBtn.disabled = !valid;
    }
    enderecoForm.querySelectorAll('input[required]').forEach(input => {
      input.addEventListener('input', validateEnderecoForm);
      input.addEventListener('change', validateEnderecoForm);
    });
    // Inicializa estado do botão ao carregar
    validateEnderecoForm();
  }

  document.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', validateForms);
    input.addEventListener('change', validateForms);
  });

  validateForms();

  // Salvar/Editar lógica para cada seção
  document.querySelectorAll('.salvar-btn').forEach((btn, idx) => {
    btn.addEventListener('click', function() {
      const form = btn.closest('form');
      const card = btn.closest('.checkout-card');
      // Coletar dados do formulário
      let dados = [];
      form.querySelectorAll('input').forEach(input => {
        if (input.type === 'radio') {
          if (input.checked) {
            dados.push({label: input.nextElementSibling.innerText, value: ''});
          }
        } else {
          if (input.value) {
            let label = input.previousElementSibling ? input.previousElementSibling.innerText : '';
            dados.push({label, value: input.value});
          }
        }
      });
      // Montar HTML dos dados salvos
      let html = '<div class="saved-info">';
      dados.forEach(d => {
        if (d.label && d.value) {
          html += `<div><strong>${d.label}:</strong> ${d.value}</div>`;
        } else if (d.label) {
          html += `<div><strong>${d.label}</strong></div>`;
        }
      });
      html += '</div>';
      // Adicionar botão editar no canto superior direito
      let editarBtn = document.createElement('button');
      editarBtn.className = 'editar-btn';
      editarBtn.innerHTML = '<span class="editar-icon">&#9998;</span> editar';
      editarBtn.style.float = 'right';
      editarBtn.style.marginTop = '-32px';
      editarBtn.style.marginRight = '-8px';
      editarBtn.style.background = 'none';
      editarBtn.style.border = 'none';
      editarBtn.style.color = '#121827';
      editarBtn.style.fontWeight = '600';
      editarBtn.style.cursor = 'pointer';
      editarBtn.style.fontSize = '1rem';
      // Esconder formulário e mostrar dados salvos
      form.style.display = 'none';
      // Remover botão editar anterior se existir
      let oldEditar = card.querySelector('.editar-btn');
      if (oldEditar) oldEditar.remove();
      // Adicionar dados salvos
      let savedDiv = card.querySelector('.saved-info');
      if (savedDiv) savedDiv.remove();
      card.insertAdjacentHTML('beforeend', html);
      card.appendChild(editarBtn);
      // Editar volta ao modo formulário
      editarBtn.addEventListener('click', function() {
        card.querySelector('.saved-info').remove();
        editarBtn.remove();
        form.style.display = '';
      });
    });
  });
});

// Validação de CPF em dados cadastrais
function validarCPF(cpf) {
  cpf = cpf.replace(/\D/g, '');
  if (cpf.length !== 11 || /^([0-9])\1+$/.test(cpf)) return false;
  let soma = 0, resto;
  for (let i = 1; i <= 9; i++) soma += parseInt(cpf.substring(i-1, i)) * (11 - i);
  resto = (soma * 10) % 11;
  if ((resto === 10) || (resto === 11)) resto = 0;
  if (resto !== parseInt(cpf.substring(9, 10))) return false;
  soma = 0;
  for (let i = 1; i <= 10; i++) soma += parseInt(cpf.substring(i-1, i)) * (12 - i);
  resto = (soma * 10) % 11;
  if ((resto === 10) || (resto === 11)) resto = 0;
  if (resto !== parseInt(cpf.substring(10, 11))) return false;
  return true;
}

// Adiciona evento ao campo CPF do primeiro formulário
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    const forms = document.querySelectorAll('.checkout-card form');
    if (forms.length > 0) {
      const cpfInput = Array.from(forms[0].querySelectorAll('input')).find(input => input.previousElementSibling && input.previousElementSibling.textContent.trim().toLowerCase().startsWith('cpf'));
      const salvarBtn = forms[0].querySelector('.salvar-btn');
      if (cpfInput && salvarBtn) {
        // Cria elemento de erro
        let cpfError = document.createElement('div');
        cpfError.style.color = 'red';
        cpfError.style.fontSize = '0.95em';
        cpfError.style.marginTop = '2px';
        cpfError.style.display = 'none';
        cpfError.textContent = 'CPF inválido!';
        cpfInput.parentElement.appendChild(cpfError);

        function checkCPFValidity() {
          if (cpfInput.value && !validarCPF(cpfInput.value)) {
            cpfError.style.display = 'block';
            cpfInput.classList.add('is-invalid');
            salvarBtn.disabled = true;
          } else {
            cpfError.style.display = 'none';
            cpfInput.classList.remove('is-invalid');
            salvarBtn.disabled = false;
          }
        }

        cpfInput.addEventListener('blur', checkCPFValidity);
        cpfInput.addEventListener('input', checkCPFValidity);
        // Inicializa estado do botão ao carregar
        checkCPFValidity();
      }
    }
  });
})();
