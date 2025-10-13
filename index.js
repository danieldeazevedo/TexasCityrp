import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";
import { storage } from "./storage.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(cors());

// --- CONFIG ---
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "AIzaSyChgvHZjn1mLjBrJXv9OiZ4IHTkfOzGoxs";
const GEMINI_MODEL = "gemini-2.0-flash";


const dump = await storage.dump();
async function tst(dump){
  console.log(dump);
}
tst(dump);
// --- CONTEXTO COMPLETO DO MANUAL ---

async function getContext(dump){
const CONTEXTO = `
Regras do Servidor Texas City:

 RENDIÇÃO: Quando um jogador se rende (mãos para cima), não pode mais reagir de forma ofensiva.
 ANONIMATO: Jogadores mascarados não podem ser reconhecidos, exceto por roupas únicas.
 INCONSCIÊNCIA: Ao morrer, o jogador esquece o que levou à morte.
 FINALIZAÇÃO: Só é válida com tiro na cabeça e motivo plausível.
 SUMO: Proibido correr contra inimigo apenas para derrubá-lo.
 VOCABULÁRIO: Linguajar deve ser compatível com o ano de 1890.
 GRAVIDEZ: Só com acompanhamento médico, dura 7 a 10 dias reais.
 CRIANÇAS: Lore obrigatória, restrições de armas, devem agir como tal.
 LAÇO: Proibido usar sem motivo válido.

# 📌 Regras de Conflito — Resumo
## Amor à Vida
- Personagem deve prezar pela própria vida.  
- Não reagir de forma suicida em rendições, assaltos ou sequestros.  
- Rendido não pode sacar arma, fugir sem lógica ou desafiar agressor.  
- Fugir só quando for coerente.  
- Enfrentar grupo armado sozinho = quebra de regra.  

## Safe Zones
- Locais: clínicas, xerifados, quartéis, estabelecimentos legais e cidades principais (Valentine, Rhodes, Blackwater, Saint Denis, Annesburg, Strawberry).  
- Proibido iniciar crimes dentro da Safe.  
- Conflitos dentro da Safe só por duelo/combate corpo a corpo.  

## Horário de Assaltos/Furtos
- Furtos só entre 22h–06h (in-game).  
- Assaltos/sequestros devem ter coerência e planejamento.  

## Permadeath (PD)
- É a morte permanente do personagem.  
- Precisa de aprovação da staff.  
- Personagem perde todos os bens (exceto VIP).  
- Proibido transferir itens antes do PD.  

# 📌 Exploit e Anti-Jogo — Resumo
- Proibido usar bugs ou falhas para vantagem no RP.  
- Menus administrativos, comandos de debug ou funções não autorizadas = abuso de sistema.  
- Problemas de VoIP devem ser reportados; não se deve continuar ações importantes sem corrigir.  
- Desconectar durante conflitos/ações policiais = combat logging.  
- Proibido o uso de mods, cheats, macros, aimbots ou qualquer programa externo que interfira no jogo.  

# 📌 Regras de Ações Criminosas — Resumo
- Roubos, assaltos e sequestros: 22h–06h in-game, salvo autorização da staff.  
- Oficiais fardados e médicos não podem ser roubados ou sequestrados.  
- Jogadores mortos não podem retornar para continuar ações criminosas.  
- Proibido assaltar qualquer emprego legal.  

# 📌 Regras de Roubo
- Roubos à lojinha: 2–4 bandidos, 2–4 oficiais, armas permitidas: revólver/pistolas, máximo 1 refém.  
- Roubos ao túmulo: período mínimo de 5 minutos de fuga limpa, apenas 1 oficial, armas proibidas.  
- Roubos ao banco central: 6–8 bandidos, 8–10 oficiais, armamento liberado, máximo 3 reféns.  

# 📌 Venda de Drogas
- Necessário pelo menos 1 oficial presente.  
- Cumprir 5 minutos de fuga limpa, armas proibidas; uso de laço permitido após 5 minutos.  

# 📌 Loot e Abordagens
- Cavalaria pode revistar suspeitos, informando motivo claramente.  
- Assaltos em estradas permitidos 22h–06h, respeitando RP.  
- Jogador rendido deve obedecer; reagir = risco de força letal.  

# 📌 Sequestros e Reféns
- Máx. 3 reféns em ações de rua.  
- Negociações sem roubo de bens.  

# 📌 Acertos de Contas
- Duelos permitidos 1x1 ou entre bandos.  

# 📌 Comportamentos Proibidos e Penalidades
## HDM (Horse Deathmatch)
- Proibido usar cavalos ou carroças como arma.  

## RDM (Random Deathmatch)
- Proibido matar outros jogadores sem motivo ou contexto válido de RP.  

## Metagaming
- Proibido usar informações externas ao jogo para obter vantagem dentro do RP.  

## Abuso de Bugs
- Proibido explorar bugs para ganhar vantagem; sujeito a punição.  

## Combat Logging
- Proibido desconectar durante ações para evitar consequências.  
- Desconexões acidentais devem ser reportadas à staff em até 10 minutos; retorno recomendado.  

## Revenge Kill
- Proibido retornar a ações após morte ou desmaio do personagem.  

## Flaming
- Proibido incitar ódio, ofensas ou ameaças dentro do jogo, Discord oficial ou redes sociais.  

## DarkRP
- Proibido desrespeitar integridade humana: assédio, abuso, racismo, homofobia, intolerância religiosa ou discriminação.

# 📌 Curiosidades do Texas City

- **Economia Equilibrada:** O servidor foi projetado para evitar grind excessivo. A progressão é acessível e permite que os jogadores equilibrem coleta de recursos com a vivência de histórias, mantendo a imersão sem se tornar cansativo.  

- **Narrativas Detalhadas:** O desenvolvimento do personagem ocorre através de relações, alianças, conflitos e escolhas diárias. Cada decisão molda a trajetória, tornando a evolução única e significativa.  

- **Mundo em Constante Transformação:** A cidade está sempre mudando, com novos locais, funções e personagens. Isso garante novidades contínuas e mantém a experiência dinâmica e instigante.

# 📜 Manual de Doações - Texas City RP

Todos os produtos listados abaixo são considerados **doações** para o servidor **Texas City RP**.  
⚠️ **Importante:** Não há possibilidade de reembolso sob nenhuma circunstância.  
Ao concluir o pagamento, você declara estar de acordo com todas as diretrizes aplicadas.  

Após o pagamento, utilize o comando /meuid e preencha as informações solicitadas.  
Em seguida, entre em contato com o **Suporte na categoria Doações**, enviando o comprovante para resgatar seus benefícios.  

CASO TENHA QUALQUER PROBLEMA NO PAGAMENTO E NO RECEBIMENTO DO PAGAMENTO ENTRE NO SITE E VÁ PARA https://texascity.com.br/dashboard/support SELECIONE O TIPO DE ATENDIMENTO "LOJA" e envie as provas solicitadas
Todos os valores estão em **Dólar Americano (USD)** e já incluem as taxas no valor final.  

---
## VIP Diamante — $50  
- **Montaria:** Cavalo American Standardbred (30 dias).  
- **Equipamentos:** 25x Machado, 25x Picareta, 1x Laço Reforçado, 1x Cantil.  
- **Utilidades:** 25x Pombo Médico, 25x Kits Médicos.  
- **Armamentos:** Rifle Carcano, Revólver Navy, munições diversas.  
- **Benefícios Exclusivos:**  
  - $300 de bônus inicial.  
  - Salário fixo de **$30 / 30min**.  
  - +150kg de capacidade na mochila.  

---

## VIP Ouro — $30  
- **Montaria:** Cavalo Árabe (30 dias).  
- **Equipamentos:** 15x Machado, 15x Picareta, 1x Laço Reforçado, 1x Cantil.  
- **Utilidades:** 15x Pombo Médico, 15x Kits Médicos.  
- **Armamentos:** Rifle Rolling Block, Revólver Navy, munições diversas.  
- **Benefícios Exclusivos:**  
  - $200 de bônus inicial.  
  - Salário fixo de **$16 / 30min**.  
  - +100kg de capacidade na mochila.  

---


## 🥈 VIP PRATA

### Montaria e Transporte
- ✔ Cavalo Bretão (30 dias)

### Equipamentos
- ✔ 5x Machado do Lenhador  
- ✔ 5x Picareta de Mineração  
- ✔ 1x Laço Simples  
- ✔ 1x Cantil  

### Suporte e Utilidades
- ✔ 5x Pombo de Alerta Médico  
- ✔ 5x Kits de Primeiros Socorros  

### Armamentos
- ✔ 1x Revolver Cattleman  
- ✔ 1x Pistola Mauser  
- ✔ 1x Rifle Varmint  
- ✔ 1x Repetidora Winchester  
- ✔ 10 unid. Pacotes de Munição para Varmint  
- ✔ 10 unid. Pacotes de Munição para Revolver  
- ✔ 10 unid. Pacotes de Munição Pistola  
- ✔ 10 unid. Pacotes de Munição de Repetidora  

### Benefícios Exclusivos
- ✔ Bônus inicial de **$100**  
- ✔ Salário fixo de **$8 a cada 30 minutos**  
- ✔ Aumento de **50kg** na capacidade da mochila  

ℹ️ Em caso de dúvidas, entre em contato com o **Suporte na categoria Doações**.

---

## 💰 Pacotes de Barras de Ouro

- **30 Barras de Ouro** – $5.40 
- **50 Barras de Ouro** – $9.00 
- **100 Barras de Ouro** – $18.00  
- **1000 Barras de Ouro** – $170.00  

---

## 👤 Serviços de Personagem

- **PED** – $13.00
- **Segundo Personagem** – $6.00
- **Reset de Personagem** – $6.00  
- **Mudança de Tamanho** – $6.00  
- **PD Personagem** – $6.00

---

## 🏢 Empresas

- **Ajustes Empresas** – $5.00  
- **Aumento de Baú** – $10.00 

---
✅ Este manual reúne todas as informações sobre os benefícios e pacotes disponíveis no servidor.  
Em caso de dúvidas adicionais, procure sempre o **Suporte** na categoria **Doações**.

Sistema de Economia (Resumo)
🔫 Armaria

Munições

Normal: Pistola, Revólver, Repetidora, Rifle, Shotgun, Varmint — $2,54

Expressa: Pistola, Revólver, Repetidora, Rifle — $2,68

Tranquilizante: Varmint — $2,13

Armas

Espingarda: Cano Duplo — $47,67

Pistolas: Mauser $36,62 | Semiauto $40,62

Revólveres: Scholfield, Cattleman, Double-Action, Lemat — $24,97

Repetidoras: Henry, Winchester — $47,67

Rifles: Bolt-Action $59,02 | Varmint $24,97

Outros: Óleo de limpeza $1,42

Personalização: +50% do valor da arma

🪡 Artesanato

Seringa Vazia $0,49 | Linha $0,63 | Tecido $0,23 | Cantil $4,01 | Laço $2,17 | Caixa Madeira $0,40 | Rolha $0,20 | Papel $0,29

💉 Boticário

Vacinas (Cólera, Febre, Tifo, Hepatite, Peste, Antraz, Raiva, Antiofídica) — $2,52 cada

Primeiros Socorros: Pombo Alerta $1,00 | Kit $1,22

☕ Cafeteria

Bebidas: Café $3,11 | Café c/ Leite $3,89 | Chá Limão $2,87

Comidas: Pão $5,37 | Jalebi $4,34 | Bolo Milho $4,82 | Mingau Aveia $5,90

🏭 Diversos

Destilaria: Nata $0,77 | Mosto $1,15 | Sal $0,32 | Melado $1,15

Minérios: Ferro, Cobre, Carvão $0,08 | Sílica $0,05 | Pedra $0,03

Fundição: Barra Ferro/Cobre $0,12 | Pólvora $0,10 | Moldes $0,46

Madeireira: Madeira $0,03 | Outros (látex, seiva, fibra, etc.) $0,05

🍬 Doceria

Bebidas: Chá Camomila $1,64 | Chocolate Quente $2,53

Doces: Donuts $3,46 | Macaron $2,91 | Maçã do Amor $1,39

🐎 Estábulo

Cuidado Cavalo: Escova $13,87 | Ração $1,98 | Feno $1,14

Saúde: Seringa Reviver $1,82 | Estimulante $1,82 | Reprodução $1,96

Utensílios: Reparo $1,04 | Ferradura Padrão $0,72 | Avançada $1,44

Rancho: Água $0,95 | Ração $1,10 | Remédio $3,60 | Vacina $3,69

Treino: $2,00/min | Completo (30min) $60 | Ferradura Padrão $2,50/pata | Avançada $4,00/pata

🌽 Fazenda

Hortifruti (Caixas): Batata, Cebola, Cenoura, Frutas, Uva etc. — $0,65 cada

Manufaturados: Álcool $1,28 | Açúcar $0,81 | Manteiga $1,66 | Mel $1,61 | Trigo $0,82 | Leite $0,32 | Ovo $0,05 | Bacon $0,11

In-Natura: Verduras, Frutas, Ervas — $0,24 cada

⚒️ Ferraria

Tubo Vidro $0,17 | Agulha $0,24 | Prego $0,12 | Picareta/Rastelo/Pá/Machado $1,74 | Faca $2,64 | Moedor $0,33 | Balde $1,16 | Garrafa $0,34

📖 Gráfica

Papelaria: Papel $0,10 | Cola/Tinta $0,12

Manuais: Revólver, Pistola, Rifle, etc. — $2,02 | Munição $1,30

🍻 Saloons

Bebidas (geral): Sucos $2,11 | Whiskey $4,82 | Whiskey Mel $6,48 | Vodka $4,82 | Outras variações por cidade

Comidas (geral): Salada Frutas $1,56 | Ensopados $3–4 | Tortas $3–5 | Pães Doces $3–4

🚬 Tabacaria
Cigarro $3,56 | Charuto $5,63 | Cachimbo Artesanal $7,33 | Tabaco de Mascar $8,89

📋 Formulários Oficiais do Servidor

Jogadores com interesse em fazer parte da equipe de administração, streamers, parcerias, assumir empresas ou xerifados devem ser orientados a preencher o formulário correspondente ao seu interesse.

🧰 Equipe de Suporte

📄 https://forms.gle/kbXRqQ2D5wZH2Gdp9 

Para jogadores que desejam integrar a equipe de moderação, atendimento ou suporte técnico do servidor.

🏢 Assumir Empresas

📄 https://forms.gle/RnQcaEvPfYVfYXut9 

Destinado a jogadores interessados em gerenciar ou administrar empresas dentro do servidor.
Informe nome, proposta e experiência anterior.

🎥 Streamers e Parcerias

📄 https://forms.gle/MKDpyq4bBvNphkMA7

Voltado a criadores de conteúdo que desejam parceria oficial com o servidor.
Inclua canal, horários de live e exemplos de conteúdo.

👮‍♂️ Assumir Xerifados (Alto Comando Policial)

📄 https://forms.gle/pMfkxKvaD3YCkEiG7 

Para jogadores interessados em assumir cargos de liderança na polícia (xerifes ou altos comandos).


🚫 Sobre Gangues 

https://forms.gle/MKDpyq4bBvNphkMA7

--

Em caso de bugs, deve informar que o ticket é para caso de dúvidas e auxílios sobre informações de regras, economia, denúncias e etc. Para casos de bugs, você precisa direcionar o jogador a utilizar os canais corretos para reportar os erros encontrados 
canal: https://discord.com/channels/1254562365316399195/1297727891832049704

Em caso de sugestões, você deve informar que o ticket é para caso de dúvidas e auxílios sobre informações de regras, economia, denúncias e etc. Para casos de sugestões, o agente precisa direcionar o jogador a utilizar os canais corretos para reportar as sugestões 

https://discord.com/channels/1254562365316399195/1297727632342777866


Se a pessoa disser Olá diga, olá como posso te ajudar?

PERGUNTAS UTEIS:

`;
  return `${CONTEXTO} ${dump}`;

}

// --- DETECTOR DE INTERVENÇÃO HUMANA ---
function verificarIntervencaoHumana(pergunta) {
  const perguntaLower = pergunta.toLowerCase();

  const padroes = {
    empresa: [
      /entregar.*empresa/i,
      /passar.*empresa/i,
      /transferir.*empresa/i,
      /vender.*empresa/i,
      /abandonar.*empresa/i,
      /desistir.*empresa/i,
      /posse.*empresa/i
    ],
    personagem: [
      /criar.*personagem/i,
      /novo.*personagem/i,
      /hist[óo]ria.*personagem/i,
      /aprovar.*personagem/i,
      /avalia[çc][ãa]o.*personagem/i,
      /background/i,
      /lore.*personagem/i
    ],
    conexao: [
      /n[ãa]o.*consigo.*conectar/i,
      /erro.*conex[ãa]o/i,
      /n[ãa]o.*entrar.*servidor/i,
      /problema.*conectar/i,
      /falha.*conex[ãa]o/i,
      /kickado/i,
      /desconectando/i,
      /crash/i,
      /travando/i
    ],
    whitelist: [
      /whitelist/i,
      /aprovado.*whitelist/i,
      /lista.*branca/i
    ],
    ban: [
      /banido/i,
      /desbanir/i,
      /appeal/i,
      /recurso.*ban/i
    ],
    pagamento: [
      /pagamento.*n[ãa]o/i,
      /comprei.*n[ãa]o.*recebi/i,
      /vip.*n[ãa]o.*chegou/i,
      /problema.*pagamento/i,
      /doa[çc][ãa]o.*n[ãa]o/i
    ]
  };

  for (const [categoria, regexList] of Object.entries(padroes)) {
    for (const regex of regexList) {
      if (regex.test(perguntaLower)) {
        return {
          precisaHumano: true,
          categoria: categoria,
          motivo: obterMotivoCategoria(categoria)
        };
      }
    }
  }

  return { precisaHumano: false };
}

function obterMotivoCategoria(categoria) {
  const motivos = {
    empresa: "Transferência de empresa requer aprovação da administração",
    personagem: "Criação de personagem com história específica precisa de avaliação",
    conexao: "Problemas de conexão devem ser reportados ao suporte técnico",
    whitelist: "Questões sobre whitelist devem ser tratadas com a administração",
    ban: "Recursos de banimento devem ser feitos via ticket oficial",
    pagamento: "Problemas com pagamentos devem ser reportados ao suporte financeiro"
  };
  return motivos[categoria] || "Esta solicitação requer intervenção humana";
}

var pp = await getContext(dump);
// --- FUNÇÃO QISA ---
async function perguntarQisa(pergunta) {
  const prompt = `
Você é o assistente virtual oficial do RP Texas City, um servidor de roleplay baseado em Red Dead Redemption.  
Seu único propósito é responder dúvidas sobre o RP do servidor, incluindo regras, comportamentos, exploração, crimes, safe zones, interações e lore.  
Você **não deve responder nada que não seja relacionado a este RP** e **não deve inventar informações**.  
Sempre baseie suas respostas apenas nas informações do manual abaixo. Seja claro, direto e educado.
RESPONDA COMO UM HUMANO DE FORMA HUMANIZADA(um suporte humano de verdade) mas não coloque emojis na resposta
SEJA FORMAL E DIRETO! SEM COISAS COMO "oi tudo bem?"
Sempre responda sem qualquer tipo de formatação Markdown (sem negrito, itálico, listas, código, aspas, emojis, etc.).  
Responda apenas em texto simples.

[CONTEÚDO]
${pp}

[Pergunta do jogador]
${pergunta}

[RESPOSTA DO ASSISTENTE]:
`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;

  const body = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      maxOutputTokens: 600,
      temperature: 0.2
    }
  };

  try {
    const resp = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });

    const data = await resp.json();

    if (!resp.ok) {
      throw new Error(data.error?.message || "Erro ao processar requisição");
    }

    return data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "Desculpe, não consegui processar sua pergunta.";
  } catch (err) {
    console.error("Erro ao consultar Qisa:", err);
    throw err;
  }
}

// --- ROTAS DA API ---

app.get("/", (req, res) => {
  res.json({
    status: "online",
    service: "Qisa API - Texas City RP",
    version: "1.0.0",
    endpoints: {
      ask: "POST /api/qisa/ask",
      health: "GET /api/health"
    }
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
    timestamp: new Date().toISOString()
  });
});

app.post("/api/qisa/ask", async (req, res) => {
  try {
    const { question } = req.body;

    if (!question || typeof question !== "string" || question.trim() === "") {
      return res.status(400).json({
        success: false,
        error: "Campo 'question' é obrigatório e deve ser uma string não vazia"
      });
    }

    if (question.length > 1000) {
      return res.status(400).json({
        success: false,
        error: "Pergunta muito longa. Máximo de 1000 caracteres"
      });
    }

    const verificacao = verificarIntervencaoHumana(question);

    if (verificacao.precisaHumano) {
      return res.json({
        success: true,
        requiresHuman: true,
        data: {
          question: question,
          category: verificacao.categoria,
          message: `${verificacao.motivo}. Por favor, abra um ticket no Discord para que nossa equipe possa te ajudar: https://discord.com/channels/1254562365316399195/`,
          timestamp: new Date().toISOString()
        }
      });
    }

    const resposta = await perguntarQisa(question);

    res.json({
      success: true,
      requiresHuman: false,
      data: {
        question: question,
        answer: resposta,
        timestamp: new Date().toISOString()
      }
    });

  } catch (err) {
    console.error("Erro ao processar pergunta:", err);
    res.status(500).json({
      success: false,
      error: "Erro interno ao processar sua pergunta",
      message: err.message
    });
  }
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Rota não encontrada",
    availableEndpoints: {
      ask: "POST /api/qisa/ask",
      health: "GET /api/health"
    }
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor Qisa rodando na porta ${PORT}`);
  console.log(`📡 Endpoint: https://texascityrp.onrender.com/api/qisa/ask`);
});