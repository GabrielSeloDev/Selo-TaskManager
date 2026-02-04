
// referente ao modal criar grupo
const nomeGrupo = document.getElementById('nomeGrupo');
const corGrupo = document.getElementById('corGrupo');
const btnSalvarGrupo = document.getElementById('btnSalvarGrupo');
const modalCriarGrupo = document.getElementById('modalCriarGrupo');
const modalGrupoBS = bootstrap.Modal.getOrCreateInstance(modalCriarGrupo);

btnSalvarGrupo.addEventListener('click', async () => {
    const nome = nomeGrupo.value.trim();
    const cor_grupo = corGrupo.value;

    if (nome === "") {
        alert("O nome do grupo não pode estar vazio!")
        return;
    }

    await window.api.grupos.salvar({nome, cor_grupo});
   
    modalGrupoBS.hide();
    nomeGrupo.value = "";
    console.log('Dados do novo grupo foram despachados com sucesso!');

});



