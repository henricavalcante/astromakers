# Astromakers - Clube de Astronomia

Site oficial do Astromakers, clube de astronomia fundado por Linus Cavalcante em Natal, Rio Grande do Norte.

## Sobre o Projeto

O Astromakers é um clube de astronomia criado por jovens apaixonados pelo cosmos, dedicado a desvendar os mistérios do universo e compartilhar o fascínio pelas estrelas com a comunidade de Natal/RN.

## Características do Site

- **Design Moderno**: Interface com tema espacial utilizando gradientes e efeitos visuais
- **Responsivo**: Totalmente adaptável para desktop, tablet e mobile
- **Animações**: Efeitos de estrelas, parallax e animações suaves ao rolar a página
- **Interativo**: Menu mobile funcional e navegação suave entre seções
- **Constelações Reais**: Mapeamento de 6 constelações autênticas com estrelas nomeadas
- **Viagem Espacial**: Planetas, nebulosas e estrelas cadentes com efeito parallax
- **Tooltips Interativos**: Nomes das estrelas aparecem ao passar o mouse

## Estrutura do Site

- **Início**: Apresentação do clube com efeito de estrelas animadas
- **Sobre**: Informações sobre Linus Cavalcante, fundador do clube
- **Nosso Propósito**: Visão e objetivos do clube organizados em 4 pilares fundamentais
- **Missão**: Cards mostrando os pilares do clube (Explorar, Educar, Conectar)
- **Atividades**: Grade com as principais atividades oferecidas pelo clube
- **Contato**: Informações de localização e contato

## Tecnologias Utilizadas

- HTML5
- CSS3 (com variáveis CSS, Grid, Flexbox, animações)
- JavaScript (ES6+)

## Como Usar

1. Abra o arquivo `index.html` em seu navegador
2. Navegue pelas diferentes seções usando o menu superior
3. Em dispositivos móveis, use o menu hamburguer para navegação

## Interagindo com as Constelações

- **Passe o mouse** sobre as constelações para ver seus nomes destacados
- **Hover nas estrelas** para ver o nome individual de cada estrela
- **Role a página** para ver o efeito de viagem espacial com parallax
- **Mova o mouse** na seção inicial para ver o efeito parallax interativo
- **Observe** as estrelas cadentes que aparecem ocasionalmente (aproximadamente a cada minuto)
  - Rastro realista que segue a direção correta do movimento
  - Diferentes ângulos e velocidades para maior naturalismo
  - Brilho gradual com efeito de cauda luminosa
- As **linhas das constelações** se iluminam ao passar o mouse

## Constelações Mapeadas

O site apresenta 6 constelações reais com suas estrelas autênticas:

### 1. **Cruzeiro do Sul** ⭐
Símbolo brasileiro e uma das constelações mais importantes para navegação no hemisfério sul.
- **Estrelas**: Acrux, Mimosa, Gacrux, Delta Crucis, Epsilon Crucis

### 2. **Órion** 🏹
A constelação do caçador, uma das mais reconhecidas no céu noturno.
- **Estrelas**: Betelgeuse, Bellatrix, Alnitak, Alnilam, Mintaka (Cinturão), Saiph, Rigel

### 3. **Ursa Maior** 🐻
Famosa pelo asterismo da "Caçarola" ou "Big Dipper".
- **Estrelas**: Dubhe, Merak, Phecda, Megrez, Alioth, Mizar, Alkaid

### 4. **Escorpião** 🦂
Constelação zodiacal com a estrela supergigante vermelha Antares.
- **Estrelas**: Antares, Tau, Delta, Theta, Kappa, Lambda, Upsilon

### 5. **Cassiopeia** 👑
Constelação em forma de W ou M, representando a rainha da mitologia.
- **Estrelas**: Schedar, Caph, Gamma, Ruchbah, Segin

### 6. **Triângulo Austral** △
Pequena constelação do hemisfério sul.
- **Estrelas**: Atria, Beta, Gamma

## Funcionalidades JavaScript

- Menu mobile toggle
- Animações de scroll
- Observador de elementos (Intersection Observer)
- Geração dinâmica de constelações reais com SVG
- Criação de 150+ estrelas de fundo
- Planetas animados em cada seção
- Nebulosas coloridas com efeito de deriva
- Estrelas cadentes realistas (direção e rastro corretos, baixa frequência)
- Efeito parallax multicamadas (scroll + mouse)
- Animação de header ao rolar
- Tooltips interativos com nomes de estrelas
- Labels de constelações ao passar o mouse

## Personalização

Você pode personalizar as cores do site editando as variáveis CSS no arquivo `styles.css`:

```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --dark-bg: #0a0e27;
    --darker-bg: #050810;
    --light-text: #ffffff;
    --gray-text: #b8c5d6;
    --accent-color: #f093fb;
    --card-bg: rgba(255, 255, 255, 0.05);
}
```

## Estrutura de Arquivos

```
astromakers/
├── index.html          # Página principal
├── styles.css          # Estilos e design
├── script.js           # Interatividade e animações
└── README.md           # Documentação
```

## Contato

Para mais informações sobre o Astromakers:
- Email: contato@astromakers.com.br
- Redes Sociais: @astromakers_natal
- Localização: Natal, Rio Grande do Norte

---

Desenvolvido com dedicação para o Astromakers
Explorando o universo juntos desde 2025
