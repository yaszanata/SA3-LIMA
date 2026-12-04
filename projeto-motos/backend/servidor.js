//imports
import express from "express";
import { fileURLToPath } from "node:url";
import { manipulador_leads, manipulador_manutencao } from "./MANIPULADOR/manipulador.js";


//configurações do servidor
export const app = express();
app.use(express.json());

//coisa nova - fazer o back ver o front
//caminho para a pasta frontend:
const pasta_front = fileURLToPath(new URL("../frontend/", import.meta.url));

//serve arquivos da pasta forntend
app.use(express.static(pasta_front));

app.use(express.urlencoded({ extended: true }));

//rotas
//1 - Bem vindo - LP
app.get("/", (req, res) => {
    res.redirect("/pages/landing-page.html");
});

//2 - Post do leads
app.post("/inscrever", async (req, res) => {
    try {
        const lead = await manipulador_leads(req.body);
        res.status(201).json({ mensagem: "Cadastro realizado com sucesso ;)" });
    }
    catch (error) {
        //para o cliente
        res.status(400).json({ erro: error.message });
        //para o desenvolvedor
        console.log("erro", error);
    }
});

//3 - Post do formulário de manutenção
app.post("/manutencao", async (req, res) => {
    try {
        const manutencao = await manipulador_manutencao(req.body);
        res.status(201).json({ mensagem: "Entrada de manutenção realizada com sucesso ;)" });
    }
    catch (error) {
        res.status(400).json({ erro: error.message });
        console.log("erro", error);
    }
});

//funções auxiliares
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});