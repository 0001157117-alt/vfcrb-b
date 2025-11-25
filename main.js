// Selecionando elementos
const cadastroForm = document.getElementById('cadastroForm');
const listaCadastros = document.getElementById('listaCadastros');
const limparListaBtn = document.getElementById('limparLista');

// Função para criar item na lista
function adicionarCadastro(nome, email) {
    const li = document.createElement('li');
    li.textContent = `Nome: ${nome} | Email: ${email}`;
    listaCadastros.appendChild(li);
}

// Evento de envio do formulário
cadastroForm.addEventListener('submit', function(e) {
    e.preventDefault(); // evita recarregar a página

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value.trim();

    if(nome && email && senha){
        adicionarCadastro(nome, email);

        // Limpa os campos
        cadastroForm.reset();
    } else {
        alert('Por favor, preencha todos os campos!');
    }
});

// Evento para limpar a lista
limparListaBtn.addEventListener('click', function() {
    listaCadastros.innerHTML = '';
});
