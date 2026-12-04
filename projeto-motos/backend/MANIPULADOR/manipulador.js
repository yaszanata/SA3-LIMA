//import
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

//configurações
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const caminho_dados = path.join(__dirname, "..", "BD", "tabela_leads.json")
const caminho_dados_manutencao = path.join(__dirname, "..", "BD", "tabela_manutencao.json")

//lógicas
//listar todos
export async function listar_todos() {
    const conteudo = await fs.readFile(caminho_dados, 'utf-8');
    return JSON.parse(conteudo);
};

//salvar todos
export async function salvar_todos(cadastros) {
    await fs.writeFile(caminho_dados, JSON.stringify(cadastros, null, 2), 'utf-8');
};

//manipular o leads
export async function manipulador_leads(dados) {
    const leads = await listar_todos();
    const lead = {
        id: randomUUID(),
        nome: dados.nome,
        email: dados.email
    };

    leads.push(lead);
    await salvar_todos(leads);
    return lead;

};

//manipular as manutenções
export async function manipulador_manutencao(dados) {
    const conteudo = await fs.readFile(caminho_dados_manutencao, 'utf-8');
    const manutencoes = JSON.parse(conteudo);
    const manutencao = {
        id: randomUUID(),
        nome: dados.nome,
        email: dados.email,
        telefone: dados.telefone,
        modelo: dados.modelo,
        tipo_manutencao: dados.tipo_manutencao,
        data_entrada: dados.data_entrada,
        descricao: dados.descricao
    };

    manutencoes.push(manutencao);
    await fs.writeFile(caminho_dados_manutencao, JSON.stringify(manutencoes, null, 2), 'utf-8');
    return manutencao;
};


//funções auxiliares