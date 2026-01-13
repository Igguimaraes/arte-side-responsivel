# npm install / npm start, para testar.

# Arte Sider — Visual Portfolio

Arte Sider é um projeto de portfólio frontend com foco em **visual exploration**, **layout structure** e **component-based architecture**.  
O projeto foi desenvolvido para treinar padrões modernos de React, design responsivo e composição de interfaces limpas.

---

## 🎯 Objetivo do Projeto

- Praticar **React fundamentals** em um contexto real
- Evoluir habilidades de **CSS (Flexbox, Grid, responsive layouts)**
- Aplicar **component architecture** e reutilização de componentes
- Implementar **routing** e páginas dinâmicas
- Construir um portfólio visual consistente, simples e escalável

---

## 🧩 Funcionalidades (Features)

- Layout responsivo (**mobile, tablet e desktop**)
- Gallery com grid dinâmico de projetos
- Páginas individuais de projeto usando **dynamic routes (`/project/:id`)**
- Menu de navegação adaptado para dispositivos móveis
- Estrutura modular e escalável de componentes
- Hierarquia visual clara e espaçamento consistente
- Comportamento otimizado de imagens por breakpoint

---

## 🛠️ Tecnologias Utilizadas

- **React** (Create React App)
- **React Router DOM**
- **JavaScript (ES6+)**
- **CSS3**
  - Flexbox
  - CSS Grid
  - Media Queries
  - Transitions & hover effects
- **HTML5 (semantic structure)**

---

## 🗂️ Estrutura do Projeto

src/
├─ components/
│ ├─ Header/
│ ├─ Footer/
│ ├─ Hero/
│ ├─ ShortAbout/
│ ├─ ProjectCard/
│ ├─ ProjectsGrid/
│
├─ pages/
│ ├─ Home.jsx
│ ├─ Gallery.jsx
│ ├─ Project.jsx
│ ├─ About.jsx
│ ├─ Contact.jsx
│
├─ data/
│ └─ project.js
│
├─ styles/
└─ App.jsx

yaml
Copiar código

---

## 🧠 Decisões Arquiteturais

- Separação clara de responsabilidades entre **pages** e **components**
- Renderização orientada a dados (**data-driven rendering**)
- Abordagem **responsive-first**
- Baixo acoplamento e fácil manutenção
- Estrutura de rotas preparada para expansão futura

---

## 📱 Estratégia de Responsividade

- Comportamento adaptativo de imagens
  - `cover` em desktop
  - `contain` em mobile
- Grid responsivo por breakpoint
  - 1 coluna (mobile)
  - 2 colunas (tablet)
  - 4 colunas (desktop)
- Controle de overflow e leitura confortável em telas menores

---

## 👤 Autor

Desenvolvido por **Igor Guimarães**

- 🔗 LinkedIn  
  https://www.linkedin.com/in/igor-guimaraes-543927391

- 💻 GitHub  
  https://github.com/Igguimaraes

---

## 📌 Observações

Este projeto foi desenvolvido como **portfólio autoral**, com foco em clareza visual, estrutura e boas práticas, evitando o uso de bibliotecas de UI prontas.

Possíveis evoluções futuras:

- Page transitions
- Filtros e categorias de projetos
- Melhorias de acessibilidade
- Otimizações de performance

---

© 2026 — Igor Guimarães. Todos os direitos reservados.
