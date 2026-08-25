# MediConnect API

API REST para gerenciamento do corpo médico e suas especialidades, desenvolvida para a rede de clínicas e telemedicina **MediConnect**.

Relacionamento **N:N** entre `Medico` e `Especialidade`, implementado via tabela pivot `MedicoEspecialidade`.

## Tecnologias

- Node.js (ESM / `"type": "module"`)
- Express
- PostgreSQL
- Prisma ORM (`7.9.1`)

## Pré-requisitos

- Node.js instalado
- PostgreSQL instalado e rodando (local ou remoto)

## Como rodar o projeto

### 1. Instalar as dependências

```bash
npm install
```

### 2. Rodar as migrations

Isso cria o banco de dados e as tabelas (`medicos`, `especialidades`, `medico_especialidades`):

```bash
npx prisma migrate dev --name init
```

### 3. Iniciar o servidor

```bash
npm start
```

Ou em modo desenvolvimento (com reload automático):

```bash
npm run dev
```

O servidor sobe em `http://localhost:3000`.

### Exemplos de payloads

**POST `/medicos`**
```json
{ "nome": "Dra. Ana Souza", "crm": "12345-SP" }
```

**POST `/especialidades`**
```json
{ "nome": "Cardiologia", "descricao": "Cuidados com o sistema cardiovascular" }
```

**POST `/medicos/vincular`**
```json
{ "medicoId": 1, "especialidadeId": 1 }
```

**PUT `/medicos`**
```json
{ "id": 1, "nome": "Dra. Ana Souza Lima" }
```

**PUT `/especialidades`**
```json
{ "id": 1, "descricao": "Nova descrição" }
```
