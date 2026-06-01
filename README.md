# 🚗 AutoPrime - Concessionária de Veículos Premium

Um site **ultra premium** e profissional para concessionária de carros, desenvolvido com HTML5, CSS3 e JavaScript vanilla puro. Design sofisticado com glassmorphism, animações avançadas e experiência de usuário excepcional.

## 🎯 Destaques Premium

- 🎨 **Glassmorphism** - Efeito de vidro fosco moderno
- 💰 **Calculadora de Financiamento** - Simulação real e funcional
- ⭐ **Depoimentos de Clientes** - Cards premium com avaliações
- 🏆 **Certificações** - Badges animados de prêmios
- 🎭 **Animações Avançadas** - Parallax, contadores, ripple effect
- 📱 **100% Responsivo** - Adaptação perfeita para todos os dispositivos
- ⚡ **Performance Otimizada** - RequestAnimationFrame e Intersection Observer

## ✨ Características Premium

### 🎨 Design Ultra Premium
- **Glassmorphism**: Efeito de vidro fosco no header com backdrop blur
- **Tipografia Luxuosa**: Fonte Playfair Display para títulos elegantes
- **Gradientes Sofisticados**: Transições de cores suaves e profissionais
- **Tema Azul Premium**: Paleta de cores azul exclusiva
- **Totalmente Responsivo**: Adaptação perfeita para todos os dispositivos
- **Micro-animações**: Detalhes visuais que encantam

### Funcionalidades

#### 🏠 Página Inicial
- Hero section impactante com gradiente animado
- Call-to-actions estratégicos
- Indicador de scroll animado

#### 🔍 Sistema de Filtros
- Filtro por categoria, marca, preço e ano
- Interface intuitiva e fácil de usar
- Resultados em tempo real

#### 🚘 Catálogo de Veículos
- Grid responsivo de veículos
- Cards interativos com efeito hover
- Badges de destaque (Novidade, Mais Vendido, Premium)
- Informações detalhadas de cada veículo
- Filtro por categorias via tabs:
  - Compactos
  - Sedans
  - SUVs
  - Pickups
  - Luxo

#### 🎯 Recursos Premium do Site
- **Seção de Benefícios**: 4 principais vantagens com ícones animados
- **Sobre Nós**: História e estatísticas com contadores animados
- **Depoimentos de Clientes**: Cards premium com avaliações 5 estrelas
- **Certificações**: Badges de prêmios e certificações
- **Calculadora de Financiamento**: Simulador interativo e funcional
- **Formulário de Contato**: Interface premium para contato
- **Informações de Contato**: Cards elegantes com ícones

#### 💫 Interatividade Premium
- **Navegação Inteligente**: Scroll suave com indicadores ativos
- **Menu Mobile**: Hamburguer menu responsivo
- **Sistema de Notificações**: Toast messages elegantes
- **Busca de Veículos**: Sistema de busca em tempo real
- **Filtros Dinâmicos**: Filtros por categoria, marca, preço e ano
- **Parallax Avançado**: Efeito de profundidade no hero
- **Animações ao Scroll**: Intersection Observer API
- **Contadores Animados**: Números que contam até o valor
- **Calculadora Funcional**: Cálculo real de financiamento
- **Efeito Ripple**: Nos botões ao clicar
- **Glassmorphism**: Efeito de vidro em múltiplos elementos

## 🎨 Paleta de Cores

- **Azul Principal**: `#0066CC`
- **Azul Escuro**: `#004C99`
- **Azul Claro**: `#3385D6`
- **Azul Secundário**: `#00B8E6`
- **Azul Accent**: `#0099FF`

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e moderna
- **CSS3**: 
  - Variáveis CSS customizadas
  - Grid e Flexbox layouts
  - Animações e transições
  - Design responsivo com media queries
  - Gradientes e sombras modernas
- **JavaScript (Vanilla)**:
  - Manipulação do DOM
  - Event listeners
  - Intersection Observer API
  - Smooth scrolling
  - Sistema de notificações

## 📱 Responsividade

O site é totalmente responsivo e se adapta a diferentes tamanhos de tela:

- **Desktop**: Layout completo com grid de 3-4 colunas
- **Tablet** (até 1024px): Layout adaptado com 2 colunas
- **Mobile** (até 768px): Layout em coluna única
- **Mobile Pequeno** (até 480px): Otimizações adicionais

## 🚀 Como Usar

1. **Clone ou baixe o repositório**
2. **Abra o arquivo `index.html`** em qualquer navegador moderno
3. **Não requer instalação** de dependências ou servidor

### Estrutura de Arquivos

```
site.concessionaria/
│
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # JavaScript
└── README.md          # Documentação
```

## 🎯 Funcionalidades Principais

### Navegação
- Menu fixo com scroll suave
- Indicadores visuais da seção ativa
- Menu mobile hamburger

### Filtros de Busca
- Filtro por categoria
- Filtro por marca
- Filtro por faixa de preço
- Filtro por ano

### Catálogo
- 10 veículos de exemplo
- Informações detalhadas (transmissão, lugares, preço)
- Imagens placeholder prontas para substituição
- Sistema de badges (Novidade, Mais Vendido, Premium)

### Formulário de Contato
- Validação de campos
- Feedback visual ao enviar
- Sistema de notificações

## 🎨 Customização

### Trocar Cores
Edite as variáveis CSS no arquivo `styles.css`:

```css
:root {
    --primary-color: #0066CC;
    --primary-dark: #004C99;
    --primary-light: #3385D6;
    --secondary-color: #00B8E6;
    --accent-color: #0099FF;
}
```

### Adicionar Veículos
Copie e cole o código de um card de veículo no `index.html` e ajuste as informações:

```html
<div class="vehicle-card" data-category="sedan">
    <div class="vehicle-image">
        <!-- Sua imagem aqui -->
    </div>
    <div class="vehicle-info">
        <!-- Informações do veículo -->
    </div>
</div>
```

### Adicionar Imagens Reais
Substitua as divs `.placeholder-image` por tags `<img>`:

```html
<div class="vehicle-image">
    <img src="caminho/para/imagem.jpg" alt="Nome do Veículo">
</div>
```

## 🌟 Melhorias Ultra Premium Implementadas

Comparado ao site original da Localiza e à versão anterior, este site oferece:

1. **Design Mais Moderno**: Interface limpa com gradientes suaves
2. **Melhor UX**: Navegação intuitiva e feedback visual constante
3. **Performance**: Código otimizado e animações suaves
4. **Acessibilidade**: Semântica HTML5 e labels descritivos
5. **Interatividade**: Sistema de filtros e busca em tempo real
6. **Responsividade**: Adaptação perfeita a todos os dispositivos
7. **Tema Personalizado**: Paleta azul profissional
8. **Animações**: Efeitos visuais modernos e elegantes
9. **Sistema de Notificações**: Feedback imediato ao usuário
10. **Código Limpo**: Fácil manutenção e customização

## 📊 Seções Premium do Site

1. **Header Glassmorphism**: Logo, menu de navegação com efeito vidro fosco
2. **Hero Animado**: Chamada principal com gradient animado e parallax
3. **Filtros Avançados**: Sistema de busca com múltiplos critérios
4. **Catálogo Interativo**: Grid de veículos com filtros por categoria e animações
5. **Benefícios Premium**: 4 vantagens com ícones e hover effects
6. **Sobre Nós**: História e estatísticas com contadores animados
7. **Depoimentos**: 3 cards de clientes com avaliações 5 estrelas
8. **Certificações**: Badges animados de prêmios e certificações
9. **Calculadora de Financiamento**: Simulador completo e funcional
10. **Contato Premium**: Formulário elegante e informações em cards
11. **Footer Profissional**: Links, redes sociais e informações legais

## 🔧 Funcionalidades JavaScript Premium

- ✅ **Menu Mobile**: Funcional com transições suaves
- ✅ **Scroll Suave**: Entre todas as seções com offset inteligente
- ✅ **Filtro Dinâmico**: Categorias com animações de entrada
- ✅ **Sistema de Busca**: Busca em tempo real nos veículos
- ✅ **Notificações Toast**: Mensagens elegantes com auto-dismiss
- ✅ **Validação de Formulário**: Feedback visual instantâneo
- ✅ **Intersection Observer**: Animações ao scroll otimizadas
- ✅ **Parallax Avançado**: Com RequestAnimationFrame para performance
- ✅ **Links Ativos**: Atualização automática baseada no scroll
- ✅ **Calculadora de Financiamento**: Cálculo real com fórmula de juros compostos
- ✅ **Contadores Animados**: Números contam até o valor final
- ✅ **Efeito Ripple**: Material Design nos botões
- ✅ **Glassmorphism Dinâmico**: Header muda com o scroll
- ✅ **Animações em Sequência**: Elementos aparecem progressivamente
- ✅ **Formatação de Moeda**: Inputs formatados automaticamente

## 🎓 Recursos Educacionais

Este projeto é ideal para:
- Estudantes aprendendo desenvolvimento web
- Portfólios de desenvolvedores
- Base para projetos reais de concessionárias
- Exemplo de boas práticas de código

## 📝 Licença

Este projeto é open source e está disponível para uso livre.

## 🤝 Contribuições

Sinta-se livre para:
- Reportar bugs
- Sugerir melhorias
- Fazer fork do projeto
- Criar pull requests

## 📞 Suporte

Para dúvidas ou sugestões, entre em contato através dos canais disponíveis no site.

---

**Desenvolvido com ❤️ para a comunidade de desenvolvedores**

🚗 **AutoPrime** - Realizando sonhos sobre quatro rodas

