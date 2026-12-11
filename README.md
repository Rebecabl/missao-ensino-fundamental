# Missão Ensino Fundamental

Plataforma educacional gamificada (PWA offline-first) para estudantes do Ensino Fundamental, reunindo **9 disciplinas**, **42 módulos**, **210 aulas interativas** e **1.071 questões comentadas** em um único portal responsivo.

**Acesse a plataforma publicada:** https://rebecabl.github.io/missao-ensino-fundamental/

---

## Matérias incluídas

| Matéria | Módulos | Aulas | Questões | Acesso direto |
| :--- | :---: | :---: | :---: | :--- |
| **Língua Portuguesa** | 5 (Numerais, Verbos, Interjeições, Sujeito e Predicado, Texto e estudo do texto) | 25 | 271 | [Abrir](./portugues/) |
| **Matemática** | 4 (Medidas de tempo/ano/mês, Temperatura, Geometria e figuras, Probabilidade/estatística/gráficos/tabelas) | 20 | 240 | [Abrir](./matematica/) |
| **História** | 8 (Fontes e tempo, Povos do Brasil, Colônia e Independência, Cidadania e República, Imigração, Fim da escravidão, Diversidade religiosa, Comunicação e fake news) | 40 | 160 | [Abrir](./historia/) |
| **Geografia** | 5 (Paisagens e espaço, Cartografia e orientação, Relevo/clima/água, Brasil e meio ambiente, Regiões do Brasil) | 25 | 100 | [Abrir](./geografia/) |
| **Ciências** | 4 (Propriedades dos materiais, Diversidade e uso dos materiais, Eletricidade e circuitos, Segurança e consumo consciente) | 20 | 60 | [Abrir](./ciencias/) |
| **Inglês** | 4 (Professions, Workplaces & Actions, Daily Routine, Time & Simple Present) | 20 | 60 | [Abrir](./ingles/) |
| **Artes** | 4 (O que é som e música, Propriedades do som, Ritmo/melodia/harmonia, Instrumentos e música brasileira) | 20 | 60 | [Abrir](./artes/) |
| **Educação Financeira** | 4 (Necessidade e desejo, O valor de um sonho, O poder dos juros, Consumo consciente) | 20 | 60 | [Abrir](./financeira/) |
| **Ética** | 4 (Solidariedade e partilha, Empatia e gratidão, Respeito e inclusão, Boas ações e cidadania) | 20 | 60 | [Abrir](./etica/) |

---

## Arquitetura e diferenciais técnicos

- **Zero dependências externas (Vanilla JS ES6+, HTML5, CSS3):** carregamento instantâneo, alta manutenibilidade e funcionamento 100% offline via **Service Worker** e **Web App Manifest**.
- **Design responsivo e acessível:** grade adaptativa, navegação por teclado, `aria-pressed`/`aria-live`, modo de impressão (`@media print`) para geração de relatório de desempenho em PDF.
- **Gamificação e aprendizagem ativa:**
  - Sistema de **XP**, **níveis**, **estrelas por módulo** e **medalhas**.
  - **Revisão inteligente de erros:** questões erradas entram automaticamente na fila de revisão até o aluno acertar.
  - **Simulados equilibrados** entre todos os assuntos de cada disciplina, com nota final e correção comentada item a item.
  - **Acessibilidade em áudio:** leitura em voz alta com **Web Speech API** (`pt-BR`) e feedback sonoro opcional via **Web Audio API**.
  - **Persistência local:** progresso isolado por disciplina em `localStorage` e consolidado no portal inicial.
