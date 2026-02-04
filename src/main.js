const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
const dbManager = require(path.join(__dirname, 'database', 'db-manager.js'));
 
let db;

// função para criar a janela
function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  // define qual janela deve carregar
  win.loadFile(path.join(__dirname, 'index.html'));
}


app.whenReady().then(() => {
  db = dbManager.setupDatabase();
  createWindow();
  
  // registra o clique no ícone do Dock (somente no macOS)
  app.on('activate', () => {
    // se não tiver nenhuma janela aberta, cria uma nova
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
  
  // front-end confirma que o main está pronto
  ipcMain.handle('app-ready', async () => {
    return "O motor do sistema está ligado e pronto para suas ordens!";
  });
  
});


// verifica se o dispositivo for macOS ele nao encerra o app ao fechar todas as janelas
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
  
});

ipcMain.on('salvarNovoGrupo', (event, dados) => {
  console.log('Dados recebidos:', dados);
  
});

