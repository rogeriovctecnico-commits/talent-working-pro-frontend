# Talent Working Pro — Frontend

Aplicação web do **Talent Working Pro**, plataforma de gestão de vagas e análise de talentos, com suporte a múltiplas empresas e diferentes níveis de acesso.

## Aplicação em produção

- **Frontend:** https://rogeriovctecnico-commits.github.io/talent-working-pro/
- **API:** https://api-talent.labfinancas.com
- **Repositório frontend:** https://github.com/rogeriovctecnico-commits/talent-working-pro-frontend
- **Repositório backend:** https://github.com/rogeriovctecnico-commits/talent-working-pro-backend

## Tecnologias

- React 19
- TypeScript
- Material UI 7
- Emotion
- Create React App
- React Scripts 5
- Fetch API

## Funcionalidades

### Autenticação e acesso
- Interface de autenticação.
- Gerenciamento do usuário autenticado por contexto.
- Controle de acesso conforme o perfil do usuário.

### Gestão empresarial
- Painel principal.
- Administração da plataforma.
- Gerenciamento de empresas.

### Gestão de vagas
- Cadastro e gerenciamento de vagas.
- Listagem das vagas.
- Integração com a API.

### Análise de talentos
- Envio de currículos.
- Seleção da vaga para análise.
- Visualização dos resultados da análise de candidatos.
- Banco de perguntas utilizado no fluxo de análise.

## Estrutura do projeto

```text
src/
├── components/
│   ├── Admin/
│   │   └── PlatformAdmin.tsx
│   ├── Auth/
│   │   └── AuthPage.tsx
│   ├── Common/
│   │   └── Navigation.tsx
│   ├── Dashboard/
│   │   └── Dashboard.tsx
│   ├── JobManagement/
│   │   ├── JobForm.tsx
│   │   └── JobList.tsx
│   └── TalentAnalysis/
│       ├── CVUpload.tsx
│       ├── JobSelector.tsx
│       └── TalentAnalysis.tsx
├── contexts/
│   └── AuthContext.tsx
├── data/
│   └── questionBank.ts
├── hooks/
│   ├── useCandidates.ts
│   └── useJobs.ts
├── services/
│   └── api.ts
├── types/
│   └── index.ts
├── App.tsx
├── index.tsx
├── App.css
├── index.css
└── theme.ts
```

## Requisitos

- Node.js.
- npm.
- Acesso ao backend para utilizar as funcionalidades integradas à API.

Ambiente local utilizado durante o desenvolvimento:
- Node.js 25.8.1
- npm 11.11.0

## Instalação

Clone o repositório:

```bash
git clone git@github.com:rogeriovctecnico-commits/talent-working-pro-frontend.git
cd talent-working-pro-frontend
```

Instale as dependências:

```bash
npm ci
```

## Configuração do ambiente

A URL do backend é definida pela variável:

```env
REACT_APP_API_URL=
```

### Desenvolvimento

Arquivo `.env.development.local`:

```env
REACT_APP_API_URL=http://localhost:8000
```

### Produção

Arquivo `.env.production`:

```env
REACT_APP_API_URL=https://api-talent.labfinancas.com
```

O Create React App carrega as variáveis conforme o ambiente e incorpora seus valores durante a compilação.

**Importante:** variáveis com prefixo `REACT_APP_` são incorporadas aos arquivos públicos gerados no build. Não armazene senhas, tokens privados ou outras credenciais nesses arquivos.

## Executando localmente

Inicie o servidor de desenvolvimento:

```bash
npm start
```

A aplicação ficará disponível em:

```text
http://localhost:3000
```

O backend deverá estar em execução em `http://localhost:8000`.

## Compilação

Gere os arquivos otimizados de produção:

```bash
npm run build
```

Os arquivos serão gerados no diretório `build/`.

O endereço-base da aplicação é definido pela propriedade `homepage` do `package.json`, necessária para a publicação no GitHub Pages.

## Testes

Execute os testes disponíveis:

```bash
npm test
```

## Publicação no GitHub Pages

A publicação utiliza a branch `gh-pages`, que contém os arquivos estáticos compilados. A branch `master` mantém o código-fonte.

O procedimento abaixo deve ser executado a partir da pasta do frontend, na branch `master`.

### 1. Gerar o build

```bash
npm ci
npm run build
```

### 2. Atualizar a branch de publicação

O procedimento utiliza um diretório temporário e clona a branch `gh-pages` existente:

```bash
PAGES_DIR="$(mktemp -d /tmp/talent-working-pro-pages.XXXXXX)"

git clone --branch gh-pages --single-branch \
  git@github.com:rogeriovctecnico-commits/talent-working-pro-frontend.git \
  "$PAGES_DIR"

rsync -av --delete \
  --exclude='.git' \
  --exclude='.nojekyll' \
  build/ "$PAGES_DIR"/

touch "$PAGES_DIR/.nojekyll"

git -C "$PAGES_DIR" add -A

git -C "$PAGES_DIR" diff --cached --quiet || \
  git -C "$PAGES_DIR" commit -m "deploy: atualiza frontend do Talent Working Pro"

git -C "$PAGES_DIR" push origin gh-pages
```

A autenticação com o GitHub é realizada por SSH, utilizando a chave configurada na máquina.

Após a publicação, a aplicação estará disponível em:

https://rogeriovctecnico-commits.github.io/talent-working-pro/

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm start` | Inicia o servidor de desenvolvimento. |
| `npm run build` | Gera a compilação de produção. |
| `npm test` | Executa os testes. |
| `npm run eject` | Expõe as configurações internas do Create React App. |

## Arquitetura

O frontend é uma aplicação React independente do backend.

A comunicação com os serviços é centralizada em `src/services/api.ts`. Os contextos e hooks organizam o estado de autenticação e os dados utilizados pelos componentes.

O backend é responsável pelas regras de negócio, autenticação, persistência, processamento de currículos e controle de acesso multiempresa.

## Repositórios relacionados

- [Talent Working Pro — Frontend](https://github.com/rogeriovctecnico-commits/talent-working-pro-frontend)
- [Talent Working Pro — Backend](https://github.com/rogeriovctecnico-commits/talent-working-pro-backend)
