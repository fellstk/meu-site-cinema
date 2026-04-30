// Função para os cards de filmes
function exibirMensagem(nomeFilme) {
    alert("Você clicou em: " + nomeFilme + ". Ótima escolha, a Jennifer tem bom gosto!");
}

// Lógica para o formulário de contato
const formulario = document.getElementById('meuFormulario');

if (formulario) {
    formulario.addEventListener('submit', function(event) {
        event.preventDefault(); // Impede a página de recarregar
        
        const nome = document.getElementById('nome').value;
        alert("Obrigada, " + nome + "! Jennifer recebeu sua mensagem (simulação).");
        
        formulario.reset(); // Limpa os campos
    });
}