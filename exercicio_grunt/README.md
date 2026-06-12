# Exercício Grunt

Automação de tarefas com Grunt: compilação de LESS e minificação de JavaScript.

## 📁 Estrutura

```
exercicio_grunt/
├── less/
│   └── main.less           → LESS com variáveis e nesting
├── js/
│   └── main.js             → JavaScript original
├── dist/                   → gerado pelo Grunt (não commitar)
│   ├── css/styles.css      → CSS compilado e minificado
│   └── js/main.min.js      → JS minificado
├── Gruntfile.js            → configuração das tarefas
├── package.json            → dependências
├── index.html
└── README.md
```

## ⚙️ Tarefas do Grunt

| Tarefa | Plugin | O que faz |
|---|---|---|
| `less` | `grunt-contrib-less` | Compila `less/main.less` → `dist/css/styles.css` |
| `uglify` | `grunt-contrib-uglify` | Minifica `js/main.js` → `dist/js/main.min.js` |
| `default` | — | Executa `less` + `uglify` em sequência |

## ▶️ Como rodar

```bash
# 1. Instalar dependências
npm install

# 2. Executar todas as tarefas
npx grunt

# Ou tarefas individuais:
npx grunt less
npx grunt uglify
```
