# Paint Coach — DEMO Web Interativa

Uma demonstração web clicável do aplicativo Paint Coach, construída com **Next.js**, **TypeScript** e **TailwindCSS**. Fluxo completo com dados mockados: Landing → Upload → Plano → Checkpoints → Resultado.

## 🎯 Características

- ✅ **5 Páginas Interativas**: Landing, Upload, Plano, Checkpoints, Resultado
- ✅ **Dados Mockados**: 4 cenários (céu, praia, montanha, cidade) com feedback realista
- ✅ **Persistência Local**: Estado salvo em localStorage durante a sessão
- ✅ **Mobile-First**: Design responsivo e otimizado para dispositivos móveis
- ✅ **Sem Backend**: Funciona completamente no frontend
- ✅ **Sem IA Real**: Feedback baseado em heurísticas e dados mockados

## 📋 Fluxo da DEMO

1. **Landing** (`/`) — Introdução e CTA "Começar Agora"
2. **Upload** (`/upload`) — Envio de imagem + seleção de mídia, nível e cenário
3. **Plano** (`/plan`) — Visualização do plano em 6 etapas estruturadas
4. **Checkpoint** (`/checkpoint`) — Navegação pelas etapas com feedback dinâmico
5. **Resultado** (`/result`) — Score técnico com 4 barras e ajustes recomendados

## 🚀 Quick Start

### Pré-requisitos

- Node.js 18+ e npm/pnpm
- Git

### Instalação Local

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/paintcoach-demo.git
cd paintcoach-demo

# Instale as dependências
pnpm install
# ou npm install

# Inicie o servidor de desenvolvimento
pnpm dev
# ou npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## 📁 Estrutura do Projeto

```
paintcoach-demo/
├── app/
│   ├── page.tsx              # Landing page
│   ├── upload/
│   │   └── page.tsx          # Upload page
│   ├── plan/
│   │   └── page.tsx          # Plano page
│   ├── checkpoint/
│   │   └── page.tsx          # Checkpoints page
│   ├── result/
│   │   └── page.tsx          # Resultado page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Estilos globais
├── lib/
│   ├── types.ts              # Tipos TypeScript
│   ├── mockData.ts           # Dados mockados
│   └── useAppState.ts        # Hook para gerenciar estado
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## 🛠️ Tecnologias

- **Next.js 16** — Framework React com App Router
- **TypeScript 5.9** — Type-safety
- **TailwindCSS 4** — Styling utility-first
- **React 19** — UI library
- **localStorage** — Persistência de estado

## 📊 Dados Mockados

### Cenários Disponíveis

| Cenário | Descrição |
|---------|-----------|
| **Céu** | Gradientes, nuvens, iluminação natural |
| **Praia** | Areia, água, reflexos de luz |
| **Montanha** | Profundidade, sombras, perspectiva |
| **Cidade** | Edifícios, perspectiva linear, iluminação urbana |

### Feedback Dinâmico

Para cada cenário, o app fornece:
- **3 Correções Específicas**: Baseadas no tipo de cena
- **1 Próxima Ação**: Recomendação prática
- **4 Scores Técnicos**: Contraste, Proporção, Bordas, Cor
- **4 Ajustes Finais**: Recomendações de melhoria

## 🎨 Personalizando

### Adicionar Novo Cenário

1. Edite `lib/mockData.ts`:

```typescript
export const SCENARIOS: Record<Scenario, string> = {
  // ... cenários existentes
  forest: 'Floresta',
};

export const FEEDBACK_BY_SCENARIO: Record<Scenario, Feedback> = {
  // ... feedback existente
  forest: {
    corrections: [
      'Textura das árvores: adicione mais detalhes nas folhas',
      'Profundidade: crie camadas de profundidade com árvores distantes',
      'Iluminação: mostre como a luz filtra através das folhas',
    ],
    nextAction: 'Trabalhe na textura e profundidade da floresta',
  },
};
```

2. Atualize `lib/types.ts`:

```typescript
export type Scenario = 'sky' | 'beach' | 'mountain' | 'city' | 'forest';
```

### Modificar Feedback

Edite os arrays em `lib/mockData.ts`:

```typescript
FEEDBACK_BY_SCENARIO[scenario].corrections // Array de 3 correções
FEEDBACK_BY_SCENARIO[scenario].nextAction   // String com próxima ação
```

## 🚢 Deploy

### Deploy no Vercel (Recomendado)

1. **Push para GitHub**:

```bash
git add .
git commit -m "feat: Paint Coach DEMO"
git push origin main
```

2. **Conecte ao Vercel**:
   - Acesse [vercel.com](https://vercel.com)
   - Clique "New Project"
   - Selecione seu repositório
   - Clique "Deploy"

3. **Pronto!** Seu app estará disponível em `https://seu-projeto.vercel.app`

### Deploy no Netlify

1. **Build para produção**:

```bash
pnpm build
```

2. **Conecte ao Netlify**:
   - Acesse [netlify.com](https://netlify.com)
   - Clique "New site from Git"
   - Selecione seu repositório
   - Build command: `pnpm build`
   - Publish directory: `.next`

### Deploy Local (Docker)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t paintcoach-demo .
docker run -p 3000:3000 paintcoach-demo
```

## 📱 Responsividade

A DEMO é totalmente responsiva:
- **Mobile**: Layout em coluna única
- **Tablet**: Grid 2 colunas
- **Desktop**: Grid 3 colunas com sticky sidebar

Teste com DevTools (F12 → Toggle device toolbar).

## 🧪 Testando o Fluxo

1. Acesse `/` (Landing)
2. Clique "Começar Agora"
3. Envie uma imagem (qualquer PNG/JPG)
4. Selecione: Acrílica, Intermediário, Praia
5. Clique "Continuar"
6. Visualize o plano em 6 etapas
7. Clique "Ir para Checkpoints"
8. Clique "Concluir Etapa" para ver feedback
9. Navegue pelas etapas
10. Veja o resultado final com scores

## 🔄 Fluxo de Estado

```
Landing
  ↓ (reset state)
Upload
  ↓ (save image, medium, level, scenario)
Plan
  ↓ (display plan based on scenario)
Checkpoint
  ↓ (show feedback from FEEDBACK_BY_SCENARIO)
Result
  ↓ (display scores from RESULTS_BY_SCENARIO)
```

Estado é persistido em localStorage e pode ser recuperado ao recarregar a página.

## 🐛 Troubleshooting

### Erro: "Cannot GET /"

```bash
# Limpe cache e reinstale
rm -rf .next node_modules
pnpm install
pnpm dev
```

### Imagem não aparece no preview

- Verifique se o arquivo é PNG/JPG
- Tamanho máximo: 10MB
- Tente recarregar a página

### Estado não persiste

- Verifique se localStorage está habilitado
- Abra DevTools → Application → Local Storage
- Procure por `paintcoach-state`

## 📝 Licença

MIT — Sinta-se livre para usar, modificar e distribuir.

## 👥 Autor

Criado com ❤️ como DEMO do Paint Coach.

---

**Links Úteis:**
- [Next.js Docs](https://nextjs.org/docs)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

**Próximas Melhorias:**
- [ ] Integração com IA real (GPT-4 Vision)
- [ ] Upload de imagens para S3
- [ ] Backend real com banco de dados
- [ ] Autenticação de usuários
- [ ] Histórico de análises
- [ ] Compartilhamento de resultados
