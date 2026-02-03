const { contextBridge, ipcRenderer, } = require('electron');


contextBridge.exposeInMainWorld('api', {
    // Envia uma mensagem (Avisa o Back)
    enviar: (canal, dados) => ipcRenderer.send(canal, dados),
    
    // Pergunta algo e espera resposta (Pede ao Back)
    pedir: (canal, dados) => ipcRenderer.invoke(canal, dados),
    
    // Escuta o Back (O Back avisa o Front)
    receber: (canal, func) => ipcRenderer.on(canal, (event, ...args) => func(...args))
});

