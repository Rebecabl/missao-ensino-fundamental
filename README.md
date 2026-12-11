# Missão Ensino Fundamental

Plataforma educacional gamificada (PWA offline-first) para estudantes do Ensino Fundamental, reunindo **4 áreas do conhecimento**, **20 módulos**, **100 aulas interativas** e **731 questões comentadas** em um único portal responsivo.

**Acesse a plataforma publicada:** https://rebecabl.github.io/missao-ensino-fundamental/

---

## Matérias incluídas

| Matéria | Módulos | Aulas | Questões | Acesso direto |
| :--- | :---: | :---: | :---: | :--- |
| **Língua Portuguesa** | 4 (Numerais, Verbos, Interjeições, Sujeito e Predicado) | 20 | 251 | [Abrir](./portugues/) |
| **Matemática** | 4 (Medidas de tempo, Temperatura, Geometria e figuras, Probabilidade e estatística) | 20 | 240 | [Abrir](./matematica/) |
| **História** | 8 (Fontes e tempo, Povos do Brasil, Colônia e Independência, Cidadania e República, Imigração, Fim da escravidão, Diversidade religiosa, Comunicação e fake news) | 40 | 160 | [Abrir](./historia/) |
| **Geografia** | 4 (Paisagens e espaço, Cartografia e orientação, Relevo/clima/água, Brasil e meio ambiente) | 20 | 80 | [Abrir](./geografia/) |

---

## Arquitetura e diferenciais técnicos

- **Zero dependências externas (Vanilla JS ES6+, HTML5, CSS3):** carregamento instantâneo, alta manutenibilidade e funcionamento 100% offline via **Service Worker** e **Web App Manifest**.
- **Design responsivo e acessível:** grade adaptativa (4 colunas em desktop, 2 colunas em mobile), navegação por teclado, `aria-pressed`/`aria-live`, modo de impressão (`@media print`) para geração de relatório de desempenho em PDF.
- **Gamificação e aprendizagem ativa:**
  - Sistema de **XP**, **níveis**, **estrelas por módulo** e **medalhas**.
  - **Revisão inteligente de erros:** questões erradas entram automaticamente na fila de revisão até o aluno acertar.
  - **Simulados equilibrados** entre os quatro assuntos de cada disciplina, com nota final e correção comentada item a item.
  - **Acessibilidade em áudio:** leitura em voz alta com **Web Speech API** (`pt-BR`) e feedback sonoro opcional via **Web Audio API**.
  - **Persistência local:** progresso isolado por disciplina em `localStorage` e consolidado no portal inicial.

---

## Estrutura do repositório

```text
missao-ensino-fundamental/
├── index.html          # Portal unificado com XP consolidado das 4 matérias
├── css/style.css       # Design system responsivo e estilos de impressão
├── assets/             # Identidade visual (Lumi SVG e ícones PWA)
├── portugues/          # Aplicação completa de Língua Portuguesa
├── matematica/         # Aplicação completa de Matemática
├── historia/           # Aplicação completa de História
└── geografia/          # Aplicação completa de Geografia
```

---

## Evolução contínua

Este repositório é atualizado continuamente com novos módulos, temas e questões para o Ensino Fundamental.
