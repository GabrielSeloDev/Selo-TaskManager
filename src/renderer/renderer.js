
async function inicializarApp() {
    console.log("Iniciando sistema...");
    
    try {
        // 1. Fazemos o "aperto de mão" com o processo Main
        // 'app-ready' é o canal que criamos lá no seu ipcMain.handle
        const mensagemDeSucesso = await window.api.pedir('app-ready');
        
        // 2. Exibimos a resposta no console para confirmar que a ponte funciona
        console.log("Resposta do Sistema:", mensagemDeSucesso);
        
        // 3. Aqui você pode chamar outras funções para carregar sua tela inicial
        // Ex: carregarDashboard();
        
    } catch (erro) {
        console.error("Erro ao conectar com o motor do sistema:", erro);
    }
}

// referente ao modal criar grupo
const nomeGrupo = document.getElementById('nomeGrupo');
const corGrupo = document.getElementById('corGrupo');
const btnSalvarGrupo = document.getElementById('btnSalvarGrupo');

btnSalvarGrupo.addEventListener('click', async () => {
    const nome = nomeGrupo.value.trim();
    const cor = corGrupo.value;

    if (nome === "") {
        alert("O nome do grupo não pode estar vazio!")
        return;
    }

    await window.api.grupos.salvar({nome, cor});

    console.log('Dados do novo grupo foram despachados com sucesso!');

});



// Executa a inicialização assim que o script é carregado
inicializarApp();
