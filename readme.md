# 📚 Documentação API Qisa - Texas City RP

## 📋 Índice
1. [Visão Geral](#visão-geral)
2. [Instalação e Configuração](#instalação-e-configuração)
3. [Endpoints da API](#endpoints-da-api)
4. [Exemplos de Integração](#exemplos-de-integração)
5. [Tratamento de Erros](#tratamento-de-erros)
6. [Segurança e Boas Práticas](#segurança-e-boas-práticas)

---

## 🎯 Visão Geral

**Qisa** é uma API HTTP que fornece respostas inteligentes sobre as regras, economia e funcionamento do servidor de roleplay Texas City (Red Dead Redemption). A API utiliza o Gemini AI para processar perguntas e retornar respostas baseadas no manual oficial do servidor.

### Características
- ✅ API RESTful simples e intuitiva
- ✅ Respostas contextualizadas e humanizadas
- ✅ Validação de entrada robusta
- ✅ Suporte a CORS
- ✅ Tratamento de erros completo

---

## 🚀 Instalação e Configuração

### Pré-requisitos
- Node.js v16 ou superior
- npm ou yarn

### Passo 1: Instalar Dependências

```bash
npm install express node-fetch dotenv cors
```

### Passo 3: Executar o Servidor

```bash
node server.js
```

O servidor estará disponível em: `http://localhost:3000`

---

## 🔌 Endpoints da API

### 1. Health Check Principal
Verifica se o serviço está online e retorna informações básicas.

**Endpoint:** `GET /`

**Resposta de Sucesso (200):**
```json
{
  "status": "online",
  "service": "Qisa API - Texas City RP",
  "version": "1.0.0",
  "endpoints": {
    "ask": "POST /api/qisa/ask",
    "health": "GET /api/health"
  }
}
```

---

### 2. Health Check Específico
Verifica o status de saúde da API.

**Endpoint:** `GET /api/health`

**Resposta de Sucesso (200):**
```json
{
  "status": "healthy",
  "timestamp": "2025-10-06T15:30:00.000Z"
}
```

---

### 3. Fazer Pergunta ao Qisa (Principal)
Envia uma pergunta sobre o servidor e recebe uma resposta contextualizada.

**Endpoint:** `POST /api/qisa/ask`

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "question": "Quais são as regras de safe zone?"
}
```

**Resposta de Sucesso (200):**
```json
{
  "success": true,
  "data": {
    "question": "Quais são as regras de safe zone?",
    "answer": "As Safe Zones são áreas protegidas onde não podem ser iniciados crimes. Os locais incluem: clínicas, xerifados, quartéis, estabelecimentos legais e as cidades principais (Valentine, Rhodes, Blackwater, Saint Denis, Annesburg e Strawberry). Dentro dessas zonas, conflitos só podem ocorrer através de duelos ou combate corpo a corpo.",
    "timestamp": "2025-10-06T15:30:00.000Z"
  }
}
```

**Resposta de Erro - Campo Vazio (400):**
```json
{
  "success": false,
  "error": "Campo 'question' é obrigatório e deve ser uma string não vazia"
}
```

**Resposta de Erro - Pergunta Muito Longa (400):**
```json
{
  "success": false,
  "error": "Pergunta muito longa. Máximo de 1000 caracteres"
}
```

**Resposta de Erro - Erro Interno (500):**
```json
{
  "success": false,
  "error": "Erro interno ao processar sua pergunta",
  "message": "Descrição detalhada do erro"
}
```

---

## 💻 Exemplos de Integração

### JavaScript (Fetch API)

```javascript
async function perguntarQisa(pergunta) {
  try {
    const response = await fetch('http://localhost:3000/api/qisa/ask', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        question: pergunta
      })
    });

    const data = await response.json();

    if (data.success) {
      console.log('Resposta:', data.data.answer);
      return data.data.answer;
    } else {
      console.error('Erro:', data.error);
      return null;
    }
  } catch (error) {
    console.error('Erro de conexão:', error);
    return null;
  }
}

// Exemplo de uso
perguntarQisa('Qual o horário permitido para assaltos?');
```

---

### Node.js (node-fetch)

```javascript
import fetch from 'node-fetch';

async function consultarQisa(pergunta