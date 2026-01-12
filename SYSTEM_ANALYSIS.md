# Análise Global do Sistema - Angélica Domingos BPO Financeiro

Este documento descreve o estado atual, a arquitetura e os componentes do sistema.

## 🚀 Visão Geral
O projeto é uma landing page premium desenvolvida para serviços de BPO Financeiro. Utiliza tecnologias modernas para proporcionar uma experiência de usuário fluida e visualmente atraente.

## 🛠️ Stack Tecnológica
- **Framework**: React 18
- **Build Tool**: Vite 6
- **Estilização**: Tailwind CSS (Mix de CDN e dependências locais)
- **Animações**: Framer Motion
- **Scroll**: Lenis (Studio Freight) para smooth scrolling
- **Tipografia**: 
  - `Plus Jakarta Sans` (Corpo do texto)
  - `Playfair Display` (Títulos/Serifada)
- **Ícones**: Lucide React
- **IA**: Integração com `@google/generative-ai` (provavelmente no `ChatWidget`)

## 🏗️ Arquitetura de Componentes
O sistema está organizado em componentes modulares dentro da pasta `components/`:

1. **Navbar**: Navegação global.
2. **Hero**: Seção de impacto inicial.
3. **About**: Informações sobre Angélica Domingos/Empresa.
4. **Services**: Detalhamento dos serviços de BPO.
5. **Methodology**: Como o serviço é executado.
6. **Pricing**: Planos e preços.
7. **Footer**: Rodapé com links e informações de contato.
8. **ChatWidget**: Interface de chat (provavelmente assistente virtual).

## 🎨 Design System (Glow & Glass)
O design segue uma estética de "Deep Midnight" com:
- **Cores**: Slate 950 como fundo, com glows em Emerald e Gold.
- **Efeitos**: Glassmorphism (painéis e pílulas com desfoque de fundo).
- **Gradientes**: Emerald (#34d399 -> #059669) e Gold (#fbbf24 -> #d97706).

## 📊 Status de Indexação (Manual)
O sistema foi mapeado manualmente devido a instabilidades temporárias no MCP Serena. Todos os arquivos principais foram verificados e a estrutura está pronta para novas implementações.
