const { contextBridge, ipcRenderer, } = require('electron');


contextBridge.exposeInMainWorld('api', {
    grupos: {
        salvar: (dadosGrupo) => ipcRenderer.invoke('grupo:salvar', dadosGrupo)
    }
});
