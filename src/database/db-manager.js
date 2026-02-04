const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

// função para ligar conectar o banco de dados
const setupDatabase = () => {
  // cria/conecta no banco de dados
  let newDB = new Database('stm.db');
  // localiza o caminho do esquema
  const caminhoSchema = path.join(__dirname, 'schema.sql');
  // lê o texto do arquivo
  const conteudoSql = fs.readFileSync(caminhoSchema, 'utf8');
  // executa
  newDB.exec(conteudoSql);

  console.log('Banco de dados configurado com sucesso!')
  return(newDB)
}

module.exports = {setupDatabase}