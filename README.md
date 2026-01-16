# Pokemon Team Manager

Uma aplicação robusta em Node.js/NestJS para gerenciamento de times e treinadores de Pokémon, integrada com PokeAPI e ViaCEP.

## 🚀 Começando

Siga estas instruções para rodar o projeto em sua máquina local.

### Pré-requisitos

- **Node.js** (v20 ou superior recomendado)
- **Docker** e **Docker Compose**

### 📥 Clonando o Repositório

```bash
git clone <URL_DO_SEU_REPOSITORIO>
cd pokemon-team-manager
```

### ⚙️ Configuração

1. **Variáveis de Ambiente**:
   Copie o arquivo de exemplo de ambiente:
   ```bash
   cp .env.example .env
   ```
   _Nota: O arquivo `.env.example` já vem pré-configurado para o setup Docker fornecido._

### 🐳 Rodando com Docker (Recomendado)

Para rodar a aplicação completa (App + Banco de Dados + Cache + Migrations) usando Docker Compose:

```bash
docker compose --env-file .env up -d --build
```

Este comando irá:

1. Iniciar o PostgreSQL (`database`).
2. Iniciar o Redis (`cache`).
3. Buildar e iniciar a aplicação NestJS (`application`) na porta `3000`.
4. Rodar as migrações do banco de dados (`migrations`).

### 🛠️ Instalação Manual (Local)

Se preferir rodar a aplicação localmente (mas ainda usando Docker para BD/Cache):

1. **Investigar Infraestrutura**:

   ```bash
   docker compose up -d database cache
   ```

2. **Instalar Dependências**:

   ```bash
   npm install
   ```

3. **Rodar Migrações**:

   ```bash
   npm run migration:run
   ```

4. **Iniciar a Aplicação**:
   ```bash
   npm run start:dev
   ```

### 📖 Documentação (Swagger)

Uma vez que a aplicação esteja rodando, acesse a documentação interativa da API em:

**[http://localhost:3000/api](http://localhost:3000/api)**

### 🧪 Comandos Adicionais

- **Rodar Testes**: `npm run test`
- **Formatar Código**: `npm run format`
- **Lint Código**: `npm run lint`

### 🏗️ Arquitetura e Design

O projeto segue uma abordagem de **Arquitetura Hexagonal (Portas e Adaptadores)** para garantir separação de responsabilidades, testabilidade e manutenibilidade.

- **Framework**: `NestJS` por sua modularidade e capacidades de injeção de dependência.
- **Banco de Dados**: `PostgreSQL` com `TypeORM` para gerenciamento robusto de dados e mapeamento objeto-relacional.
- **Cache**: `Redis` é usado para cachear requisições GET, melhorando a performance para endpoints de alto tráfego.
- **Serviços Externos**:
  - **PokeAPI**: Busca dados de Pokémon. Implementado via padrão **Adapter** para desacoplar a API externa da lógica de domínio.
  - **ViaCEP**: Autocompleta endereços de treinadores. Também implementado via padrão **Adapter**.

#### Decisões de Design Chave

1. **Conceitos de Domain-Driven Design (DDD)**:
   - Clara separação entre `Domain` (Entidades, Interfaces de Repositório), `Application` (Serviços, Casos de Uso), `Infrastructure` (Persistência, Adaptadores) e `Presentation` (Controllers, DTOs).
2. **Padrões de Projeto**:
   - **Repository Pattern**: Camada de abstração entre domínio e mapeamento de dados.
   - **Adapter Pattern**: Para integrações de API externa (`ViaCepAdapter`, `PokeApiAdapter`).
   - **Decorator Pattern**: Decorators customizados para cache (`@CacheKey`, `@CacheTTL`, `@InvalidateCache`).
3. **Estratégia de Cache**:
   - Cache automatizado para requisições `GET` com TTL configurável.
   - Invalidação inteligente de cache: Modificar uma entidade (Criar/Atualizar/Deletar) invalida automaticamente as chaves de cache relacionadas (ex: criar um time invalida `all_teams`).

### ℹ️ Observações

- **Banco de Dados**:
  - Host: `localhost` (externo) / `database` (interno)
  - Porta: `5432`
  - Usuário/Senha: Definidos no `.env` (Padrão: `postgres`/`postgres` para dev local)
- **Redis**:
  - Host: `localhost` (externo) / `cache` (interno)
  - Porta: `6379`
- **Estratégia de Cache**: A aplicação usa Redis para cachear respostas (TTL padrão de 1h).
- **Regras de Negócio**:
  - Times são limitados a 5 Pokémons.
  - Treinadores têm endereços preenchidos automaticamente via `cep`.
