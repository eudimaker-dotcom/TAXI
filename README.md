# 🇦🇴 Urban Kinetic: Planeador de Trânsito Angolano & Carteira Digital

**Urban Kinetic** é um planeador de mobilidade urbana e carteira digital pioneira de excelência, desenhado especificamente para Luanda e outras províncias, conectando a icônica e dinâmica rede informal de **candongueiros** locais (as famosas carrinhas azuis e brancas) com ferramentas de navegação e fintech modernas.

> *"Aproximando a energia das nossas ruas e o dinamismo do candongueiro da tecnologia digital contemporânea, promovendo inclusão e organização urbana."*

---

## 📱 Funcionalidades Principais (Core Features)

1. **🚉 Painel "Estação":** 
   - Acompanhamento de rotas urbanas de candongueiro e táxis coletivos.
   - Status de lotação e tempo estimado de partida.
   - Quadro informativo e feedback em tempo real para o passageiro.

2. **📍 Rastreador Rodoviário (Real-time Tracker):**
   - Mapa dinâmico simulando as principais vias e engarrafamentos de Luanda.
   - Identificação física do candongueiro e da carrinha tradicional (*candongueiro livery*).
   - Atualizações em tempo real das rotas e nós logísticos urbanos.

3. **✌️ Guia de Gestos & Gírias de Rua (Signal Guide):**
   - Dicionário interativo dos icônicos sinais manuais de Luanda usados para indicar destinos aos candongueiros (ex: *Membro / Entrada*, *Maianga*, *Mutamba*).
   - Glossário cultural das gírias de rua angolanas comuns em trânsito.
   - Quiz de Rua interativo para testar conhecimentos de direção e costumes locais.

4. **🤖 Mano Boy AI (AI Transit Coach):**
   - Um coach inteligente e assistente de trânsito impulsionado pela API Google Gemini.
   - Respostas contextualizadas com termos culturais angolanos para ajudar a traçar melhores rotas e evitar engarrafamentos.

5. **💳 Carteira Digital (Wallet):**
   - Transações e histórico digital unificados.
   - Criação e ativação de **Criar Bilhete Pré-Pago** para viagens fáceis sem troco em papel.
   - Integração com cartões virtuais e recargas digitais.

---

## 🛠️ Tecnologias Utilizadas (Tech Stack)

- **Frontend:** React 19, TypeScript, Tailwind CSS, Lucide Icons, Framer Motion.
- **Backend/Middlewares:** Express, `tsx`.
- **Bundling & Compilação:** Vite (para assets do frontend), `esbuild` (que empacota e simplifica a execução do servidor em produção no arquivo robusto `dist/server.cjs`).
- **Inteligência Artificial:** SDK oficial `@google/genai` (Google Gemini API).

---

## 🚀 Como Executar o Projeto Localmente

### 1. Pré-requisitos
- Ter o **Node.js** (v18 ou superior) instalado em sua máquina.
- Uma chave de API para o Gemini (caso deseje usar o assistente **Mano Boy AI**).

### 2. Instalação de Dependências
Instale todas as bibliotecas necessárias declaradas no `package.json`:
```bash
npm install
```

### 3. Configurar Variáveis de Ambiente
Crie um arquivo `.env` com base no arquivo `.env.example`:
```bash
cp .env.example .env
```
Adicione sua chave de API do Gemini no `.env`:
```env
GEMINI_API_KEY="SUA_CHAVE_GEMINI_API"
```

### 4. Executar em Modo de Desenvolvimento
Para subir o servidor de desenvolvimento com hot-reloading de TypeScript e Vite integrado:
```bash
npm run dev
```
O servidor estará escutando na porta **3000**: aceda a `http://localhost:3000`.

---

## 📦 Compilação e Produção (Build & Deployment)

Para garantir uma performance impecável e carregamentos ultra-rápidos adequados para containers na nuvem (como Cloud Run) ou servidores VPS:

1. **Construir o Projeto (Build):**
   Este passo compila os arquivos do frontend via Vite para a pasta `dist/` e transpila o backend do Express no robusto e consolidado arquivo `dist/server.cjs` usando o `esbuild`.
   ```bash
   npm run build
   ```

2. **Iniciar em Produção:**
   Inicia o servidor de produção otimizado:
   ```bash
   npm run start
   ```

---

## 🎨 Identidade Visual e Design

- **Estilo Moderno:** Cores vibrantes com gradientes imersivos inspirados no céu de Luanda e na emblemática faixa azul dos candongueiros.
- **Micro-interações:** Transições dinâmicas ao alternar de aba para um feedback responsivo e fluido.
- **Acessibilidade:** Textos de alto contraste e layout responsive que se ajusta perfeitamente de telemóveis a desktops de alta resolução.
