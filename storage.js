import { Redis } from "@upstash/redis";

// Classe para lidar com Redis (Upstash)
class RedisStorage {
  constructor() {
    // Configuração direta com URL e TOKEN
    this.redis = new Redis({
      url: "https://harmless-stud-20879.upstash.io",
      token: "AVGPAAIncDI2YTFjODBiYmNmNGQ0NWI3ODU1MWMyMTkxMjE1NjdmMnAyMjA4Nz9",
    });
  }

  async set(key, value) {
    await this.redis.set(key, value);
  }

  async get(key) {
    return await this.redis.get(key);
  }

  async del(key) {
    await this.redis.del(key);
  }

  async keys(pattern = "*") {
    return await this.redis.keys(pattern);
  }

  async listAll() {
    const keys = await this.keys();
    const dados = {};
    for (const key of keys) {
      const valor = await this.get(key);
      dados[key] = valor;
    }
    return dados;
  }

  async dump() {
    const dados = await this.listAll();
    const informacoes = JSON.stringify(dados, null, 2);
    console.log("📦 Dump do Redis:\n", informacoes);
    return informacoes;
  }
}

// Exporta a instância global
export const storage = new RedisStorage();