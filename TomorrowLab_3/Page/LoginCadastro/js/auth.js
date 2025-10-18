// ======= Cadastro =======
const cadastroForm = document.getElementById("cadastroForm");
if (cadastroForm) {
  cadastroForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmaSenha = document.getElementById("confirmaSenha").value;

    // Validações
    if (nome.length < 3) {
      alert("Nome deve ter pelo menos 3 caracteres");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("E-mail inválido");
      return;
    }

    if (senha.length < 6) {
      alert("Senha deve ter no mínimo 6 caracteres");
      return;
    }

    if (senha !== confirmaSenha) {
      alert("As senhas não coincidem");
      return;
    }

    // Enviar para API
    fetch('http://localhost:8080/usuarios', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ nome, email, senha })
    })
    .then(response => {
      if (!response.ok) {
        return response.json().then(data => { throw new Error(data.message || 'Erro ao cadastrar usuário'); });
      }
      return response.json();
    })
    .then(data => {
      alert('Cadastro realizado com sucesso!');
      cadastroForm.reset();
      window.location.href = "login.html";
    })
    .catch(error => {
      alert('Erro ao cadastrar usuário: ' + error.message);
    });
  });
}

// ======= Login =======
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const loginUsuario = document.getElementById("loginUsuario").value.trim();
    const loginSenha = document.getElementById("loginSenha").value;

    fetch('http://localhost:8080/usuarios')
      .then(response => {
        if (!response.ok) throw new Error('Erro ao buscar usuários');
        return response.json();
      })
      .then(usuarios => {
        const usuarioValido = usuarios.find(u => (u.email === loginUsuario || u.nome === loginUsuario) && u.senha === loginSenha);
        if (!usuarioValido) {
          alert("Usuário ou senha inválidos");
          return;
        }
        alert("Login realizado com sucesso!");
        window.location.href = "http://127.0.0.1:5500/TomorrowLab_3/Page/Home/index.html";
      })
      .catch(error => {
        alert('Erro ao realizar login: ' + error.message);
      });
  });
}
