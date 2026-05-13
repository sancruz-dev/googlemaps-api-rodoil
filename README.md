# 🗺️ RodOil Maps

<p align="center">
  <img src="https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-5.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-5.0-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Google_Maps_API-2.19-4285F4?style=for-the-badge&logo=googlemaps&logoColor=white" />
</p>

<p align="center">
  Aplicação web de mapeamento interativo desenvolvida com React, TypeScript e a API do Google Maps, permitindo visualização de pontos de interesse com marcadores customizados.
</p>

---

## 📋 Sumário

- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Tecnologias](#-tecnologias)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação e Execução](#-instalação-e-execução)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Configuração da API Key](#-configuração-da-api-key)
- [Scripts Disponíveis](#-scripts-disponíveis)

---

## 📌 Sobre o Projeto

O **RodOil Maps** é uma aplicação de mapeamento interativo que utiliza a Google Maps JavaScript API para exibir localizações e pontos de interesse em um mapa integrado à interface web. O projeto foi construído com foco em performance e escalabilidade, utilizando o ecossistema moderno do React com TypeScript.

---

## ✨ Funcionalidades

- 🗺️ **Mapa interativo** com renderização via Google Maps
- 📍 **Marcadores customizados** com ícones personalizados por categoria
- 🏷️ **Labels informativos** exibidos sobre cada marcador
- 📦 **Múltiplas categorias de pontos** (sede, estacionamento, biblioteca, informações)
- ⚡ **Carregamento assíncrono** da API com feedback de estado

---

## 🛠️ Tecnologias

| Tecnologia | Versão | Descrição |
|---|---|---|
| [React](https://react.dev/) | 18.2.0 | Biblioteca UI principal |
| [TypeScript](https://www.typescriptlang.org/) | 5.3 | Tipagem estática |
| [Vite](https://vitejs.dev/) | 5.0 | Bundler e dev server |
| [Tailwind CSS](https://tailwindcss.com/) | 3.4 | Estilização utilitária |
| [@react-google-maps/api](https://react-google-maps-api-docs.netlify.app/) | 2.19.2 | Integração com Google Maps |

---

## ✅ Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:

- [Node.js](https://nodejs.org/) >= 18.0.0
- [npm](https://www.npmjs.com/) >= 8.0.0
- Uma **chave de API do Google Maps** válida com as seguintes APIs habilitadas:
  - Maps JavaScript API
  - Distance Matrix API *(para uso futuro)*

---

## 🚀 Instalação e Execução

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/rodoil-maps.git
cd rodoil-maps/app
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure a API Key

Crie um arquivo `.env` na raiz do diretório `app/` com o seguinte conteúdo:

```env
VITE_GOOGLE_MAPS_API_KEY=sua_chave_aqui
```

> ⚠️ **Atenção:** nunca exponha sua chave de API diretamente no código-fonte. Utilize variáveis de ambiente.

### 4. Inicie o servidor de desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`.

---

## 📁 Estrutura do Projeto

```
app/
├── public/                  # Arquivos estáticos públicos
├── src/
│   ├── assets/
│   │   └── img/             # Imagens e ícones customizados
│   ├── pages/
│   │   ├── MapPage.tsx      # Página principal com o mapa
│   │   └── MapPage.css      # Estilos da página
│   ├── app.tsx              # Componente raiz
│   ├── main.tsx             # Entry point da aplicação
│   ├── index.css            # Estilos globais (Tailwind)
│   └── vite-env.d.ts        # Tipagens do Vite
├── index.html               # Template HTML principal
├── package.json             # Dependências e scripts
├── tailwind.config.js       # Configuração do Tailwind CSS
├── postcss.config.js        # Configuração do PostCSS
├── tsconfig.json            # Configuração do TypeScript
├── tsconfig.node.json       # Configuração TS para o Vite
└── vite.config.ts           # Configuração do Vite
```

---

## 🔑 Configuração da API Key

1. Acesse o [Google Cloud Console](https://console.cloud.google.com/)
2. Crie ou selecione um projeto
3. Ative a **Maps JavaScript API**
4. Gere uma chave de API em **APIs & Services > Credentials**
5. Recomenda-se restringir a chave por domínio para uso em produção

---

## 📜 Scripts Disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento com HMR |
| `npm run build` | Compila o TypeScript e gera o build de produção |
| `npm run preview` | Pré-visualiza o build de produção localmente |
