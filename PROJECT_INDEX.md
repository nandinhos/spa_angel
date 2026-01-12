# Índice do Projeto - Angélica Domingos BPO

Guia de navegação e estrutura de arquivos.

## 📂 Estrutura de Diretórios

```text
/
├── components/          # Componentes React (UI)
│   ├── About.tsx        # Seção Sobre
│   ├── ChatWidget.tsx   # Widget de Chat IA
│   ├── Footer.tsx       # Rodapé
│   ├── Hero.tsx         # Seção Hero (Impacto)
│   ├── Methodology.tsx  # Metodologia de Trabalho
│   ├── Navbar.tsx       # Barra de Navegação
│   ├── Pricing.tsx      # Tabela de Preços
│   └── Services.tsx     # Listagem de Serviços
├── public/              # Assets estáticos
├── App.tsx              # Componente principal e lógica de scroll (Lenis)
├── index.tsx            # Ponto de entrada React
├── index.html           # Template HTML + Estilos Globais + Tailwind CDN
├── package.json         # Dependências e scripts
├── tsconfig.json        # Configuração TypeScript
└── vite.config.ts       # Configuração do Vite
```

## ⚙️ Scripts Disponíveis
- `npm run dev`: Inicia o servidor de desenvolvimento.
- `npm run build`: Gera o bundle de produção.
- `npm run preview`: Visualiza o build de produção localmente.

## 📍 Pontos de Interesse para Implementação
- **ChatWidget.tsx**: Alvo para melhorias na integração com IA.
- **Pricing.tsx**: Local para ajuste de planos e valores.
- **index.html**: Contém as variáveis CSS (`:root`) que definem a identidade visual.
