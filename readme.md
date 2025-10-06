# 🤖 API Qisa - Texas City RP

Assistente virtual inteligente para responder dúvidas sobre o servidor Texas City RP.

## 🚀 Como Usar

### Endpoint
```
https://texascityrp.onrender.com/api/qisa/ask
```

### Exemplo Básico

```javascript
async function perguntarQisa(pergunta) {
  const response = await fetch('https://texascityrp.onrender.com/api/qisa/ask', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question: pergunta })
  });

  const data = await response.json();

  if (data.success) {
    // Verifica se precisa de suporte humano
    if (data.requiresHuman) {
      console.log('⚠️ Requer suporte:', data.data.message);
    } else {
      console.log('✅ Resposta:', data.data.answer);
    }
  }
}

// Usar
perguntarQisa('Quais são as regras de safe zone?');
```

## 📦 Resposta da API

### Resposta Normal
```json
{
  "success": true,
  "requiresHuman": false,
  "data": {
    "question": "Quais são as regras de safe zone?",
    "answer": "As Safe Zones são áreas protegidas...",
    "timestamp": "2025-10-06T15:30:00.000Z"
  }
}
```

### Requer Suporte Humano
```json
{
  "success": true,
  "requiresHuman": true,
  "data": {
    "question": "Quero entregar minha empresa",
    "category": "empresa",
    "message": "Transferência de empresa requer aprovação...",
    "timestamp": "2025-10-06T15:30:00.000Z"
  }
}
```

## 🛠️ Exemplo Completo

```javascript
async function consultarQisa(pergunta) {
  try {
    const response = await fetch('https://texascityrp.onrender.com/api/qisa/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: pergunta })
    });

    const result = await response.json();

    if (!result.success) {
      throw new Error(result.error);
    }

    if (result.requiresHuman) {
      return {
        type: 'human_required',
        category: result.data.category,
        message: result.data.message
      };
    }

    return {
      type: 'answer',
      answer: result.data.answer
    };

  } catch (error) {
    console.error('Erro:', error);
    return null;
  }
}

// Exemplo de uso
const resultado = await consultarQisa('Qual o horário de assaltos?');

if (resultado) {
  if (resultado.type === 'human_required') {
    alert(resultado.message);
  } else {
    console.log(resultado.answer);
  }
}
```

## 🎯 Detecção Automática de Suporte

O Qisa detecta automaticamente quando uma pergunta precisa de um atendente humano:

| Categoria | Exemplos |
|-----------|----------|
| **Empresa** | "Quero entregar minha empresa" |
| **Personagem** | "Criar personagem com história específica" |
| **Conexão** | "Não consigo conectar no servidor" |
| **Whitelist** | "Como funciona a whitelist?" |
| **Ban** | "Fui banido injustamente" |
| **Pagamento** | "Comprei VIP e não recebi" |

## 💬 Integração Discord Bot

```javascript
import { Client, GatewayIntentBits } from 'discord.js';

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  if (message.mentions.has(client.user)) {
    const pergunta = message.content.replace(/<@!?\d+>/, '').trim();

    const response = await fetch('https://texascityrp.onrender.com/api/qisa/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: pergunta })
    });

    const data = await response.json();

    if (data.success) {
      if (data.requiresHuman) {
        message.reply(`⚠️ **Suporte Necessário**\n${data.data.message}`);
      } else {
        message.reply(data.data.answer);
      }
    }
  }
});

client.login(process.env.DISCORD_TOKEN);
```

## 🌐 Outros Exemplos

### Node.js
```javascript
import fetch from 'node-fetch';

const response = await fetch('https://texascityrp.onrender.com/api/qisa/ask', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ question: 'Quais são as regras de PD?' })
});

const data = await response.json();
console.log(data.data.answer);
```

### Python
```python
import requests

response = requests.post(
    'https://texascityrp.onrender.com/api/qisa/ask',
    json={'question': 'Quais são as regras de PD?'}
)

data = response.json()
print(data['data']['answer'])
```

### PHP
```php
<?php
$ch = curl_init('https://texascityrp.onrender.com/api/qisa/ask');
curl_setopt($ch, CURLOPT_POST, 1);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode(['question' => 'Quais são as regras de PD?']));
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

$response = curl_exec($ch);
$data = json_decode($response, true);

echo $data['data']['answer'];
?>
```

## 📋 Validações

- ✅ Pergunta obrigatória
- ✅ Máximo de 1000 caracteres
- ✅ Deve ser uma string não vazia

## 🔗 Links Úteis

- **Discord**: https://discord.com/channels/1254562365316399195/
- **Site**: https://texascity.com.br
- **Suporte**: https://texascity.com.br/dashboard/support

---

**Versão**: 1.0.0  
**Desenvolvido para**: Texas City RP