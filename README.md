# Lista de Tarefas com React e Deploy na Vercel

Projeto prático simples: lista de tarefas com **Flexbox** e **deploy**.

---

## 🎯 Objetivos

- Criar uma **lista de tarefas** (To-Do) simples
- Usar **Flexbox** para layout
- Persistir em **localStorage**
- Fazer **deploy na Vercel**

---

## 🧱 Stack

- Vite + React 18
- Tailwind CSS
- Vercel

---

## 🚀 Setup

```bash
npm create vite@latest tasklist
cd tasklist
npm i
npm i -D tailwindcss @tailwindcss/vite
```

**vite.config.js**:

```js
// Importa a função de configuração do Vite
import { defineConfig } from 'vite'
// Importa o plugin React para suportar JSX e Fast Refresh
import react from '@vitejs/plugin-react'
// Importa o plugin Tailwind CSS como plugin do Vite
import tailwindcss from '@tailwindcss/vite'

// Exporta a configuração do projeto Vite
export default defineConfig({
  // Define os plugins que serão utilizados no projeto
  plugins: [react(), tailwindcss()], // React para JSX + Tailwind para estilos
})
```

**src/index.css**:

```css
/* Importa todas as classes utilitárias do Tailwind CSS */
@import "tailwindcss";
```

---

## 🗂️ Estrutura

```bash
src/
  components/
    Button.jsx
    Input.jsx
    TaskList.jsx
  App.jsx
  design-tokens.js
  main.jsx
  index.css
```

---

## 💻 Código

## Sistema de Design Tokens

Antes de criar componentes, vamos estabelecer nossos tokens de design. Crie `src/design-tokens.js`:

```js
// src/design-tokens.js
// Exporta um objeto com todos os tokens de design do projeto
// Tokens são valores reutilizáveis para manter consistência visual
export const designTokens = {
  // Paleta de cores do sistema
  colors: {
    // Cor primária (azul) - usada em botões e elementos principais
    primary: {
      50: 'bg-blue-50',   // Tom muito claro para backgrounds
      100: 'bg-blue-100', // Tom claro
      500: 'bg-blue-500', // Tom médio/padrão
      600: 'bg-blue-600', // Tom hover
      700: 'bg-blue-700', // Tom mais escuro
      900: 'bg-blue-900'  // Tom muito escuro
    },
    // Cor secundária (roxo) - para elementos complementares
    secondary: {
      50: 'bg-purple-50',   // Tom claro
      500: 'bg-purple-500', // Tom médio
      600: 'bg-purple-600'  // Tom hover
    },
    // Cor de sucesso (verde) - para feedback positivo
    success: {
      50: 'bg-green-50',   // Tom claro
      500: 'bg-green-500', // Tom médio
      600: 'bg-green-600'  // Tom hover
    },
    // Cor de perigo/erro (vermelho) - para exclusões e erros
    danger: {
      50: 'bg-red-50',   // Tom claro
      500: 'bg-red-500', // Tom médio
      600: 'bg-red-600'  // Tom hover
    }
  },
  // Espaçamentos padronizados (padding) para uso consistente
  spacing: {
    xs: 'p-1', // Extra pequeno: 0.25rem (4px)
    sm: 'p-2', // Pequeno: 0.5rem (8px)
    md: 'p-4', // Médio: 1rem (16px)
    lg: 'p-6', // Grande: 1.5rem (24px)
    xl: 'p-8'  // Extra grande: 2rem (32px)
  },
  // Raios de borda padronizados para cantos arredondados
  borderRadius: {
    sm: 'rounded-sm',   // Pequeno: 0.125rem
    md: 'rounded-md',   // Médio: 0.375rem
    lg: 'rounded-lg',   // Grande: 0.5rem
    xl: 'rounded-xl',   // Extra grande: 0.75rem
    full: 'rounded-full' // Circular: 9999px
  }
}

// Função utilitária para extrair e manipular classes CSS do token
export const getTokenClasses = (token, type) => {
  // Se não houver token, retorna string vazia
  if (!token) return ''
  // Se o token já contiver o prefixo desejado (bg-, text-, border-), mantém como está
  if (token.startsWith(type)) return token
  // Caso contrário, adiciona o prefixo ao token
  return `${type}-${token}`
}
```

## Button Component com Variants

Crie um sistema de botões flexível em `src/components/Button.jsx`:

```jsx
// src/components/Button.jsx
// Importa os tokens de design e função utilitária
import { designTokens, getTokenClasses } from '../design-tokens'

// Componente Button reutilizável com múltiplas variações
const Button = ({ 
  children,               // Conteúdo do botão (texto, ícones, etc)
  variant = 'primary',    // Variante de cor do botão
  size = 'md',           // Tamanho do botão
  disabled = false,      // Se o botão está desabilitado
  loading = false,       // Se o botão está em estado de carregamento
  icon = null,          // Ícone opcional a ser exibido
  onClick,              // Função callback ao clicar
  className = '',       // Classes CSS adicionais
  ...props              // Outras props HTML do botão
}) => {
  
  // Define variantes de cores usando os design tokens
  const colorVariants = {
    // Botão primário: azul sólido com texto branco
    primary: `${getTokenClasses(designTokens.colors.primary[500], 'bg')} 
              hover:${getTokenClasses(designTokens.colors.primary[600], 'bg')} 
              text-white ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`,
    
    // Botão secundário: roxo sólido com texto branco
    secondary: `${getTokenClasses(designTokens.colors.secondary[500], 'bg')} 
                hover:${getTokenClasses(designTokens.colors.secondary[600], 'bg')} 
                text-white ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`,
    
    // Botão de sucesso: verde sólido com texto branco
    success: `${getTokenClasses(designTokens.colors.success[500], 'bg')} 
              hover:${getTokenClasses(designTokens.colors.success[600], 'bg')} 
              text-white ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`,
    
    // Botão de perigo: vermelho sólido com texto branco
    danger: `${getTokenClasses(designTokens.colors.danger[500], 'bg')} 
             hover:${getTokenClasses(designTokens.colors.danger[600], 'bg')} 
             text-white ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`,
    
    // Botão outline: apenas borda, fundo transparente
    outline: `border-2 ${getTokenClasses(designTokens.colors.primary[500], 'border')} 
              ${getTokenClasses(designTokens.colors.primary[500], 'text')} 
              hover:${getTokenClasses(designTokens.colors.primary[500], 'bg')} 
              hover:text-white ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`,
    
    // Botão ghost: sem borda, fundo transparente que aparece no hover
    ghost: `${getTokenClasses(designTokens.colors.primary[500], 'text')} 
            hover:${getTokenClasses(designTokens.colors.primary[50], 'bg')} 
            ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`
  }
  
  // Define variações de tamanho com padding e tamanho de fonte
  const sizeVariants = {
    xs: `px-2 py-1 text-xs ${designTokens.borderRadius.sm}`,     // Extra pequeno
    sm: `px-3 py-1.5 text-sm ${designTokens.borderRadius.md}`,   // Pequeno
    md: `px-4 py-2 text-base ${designTokens.borderRadius.md}`,   // Médio (padrão)
    lg: `px-6 py-3 text-lg ${designTokens.borderRadius.lg}`,     // Grande
    xl: `px-8 py-4 text-xl ${designTokens.borderRadius.lg}`      // Extra grande
  }
  
  // Classes base aplicadas a todos os botões
  const baseClasses = `font-semibold transition-all duration-200 focus:outline-none 
                      focus:ring-2 focus:ring-blue-300 inline-flex items-center justify-center gap-2`
  
  // Combina todas as classes CSS baseado nas props
  const buttonClasses = `
    ${baseClasses}                                    // Classes base
    ${colorVariants[variant]}                         // Cor selecionada
    ${sizeVariants[size]}                            // Tamanho selecionado
    ${loading ? 'pointer-events-none' : ''}          // Desabilita cliques durante loading
    ${className}                                      // Classes customizadas
  `.trim()

  return (
    <button 
      className={buttonClasses}      // Aplica todas as classes
      disabled={disabled || loading} // Desabilita se disabled ou loading
      onClick={onClick}              // Handler de clique
      {...props}                     // Props adicionais do HTML button
    >
      {/* Exibe spinner animado durante carregamento */}
      {loading && (
        // Ícone de loading (spinner) animado
        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
          {/* Círculo de fundo (25% opacidade) */}
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          {/* Arco que gira (75% opacidade) */}
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      {/* Exibe o ícone customizado se fornecido e não estiver em loading */}
      {icon && !loading && icon}
      {/* Conteúdo principal do botão (texto, elementos, etc) */}
      {children}
    </button>
  )
}

export default Button
```

## Input Component com Estados

Crie um sistema de inputs em `src/components/Input.jsx`:

```jsx
// src/components/Input.jsx
import { useState } from 'react'

// Componente Input reutilizável com validação e estados visuais
const Input = ({ 
  label = '',           // Texto do label acima do input
  placeholder = '',     // Texto placeholder dentro do input
  type = 'text',       // Tipo do input (text, email, password, etc)
  error = '',          // Mensagem de erro (se houver)
  success = false,     // Se o input está em estado de sucesso
  disabled = false,    // Se o input está desabilitado
  icon = null,        // Ícone opcional no início do input
  helper = '',        // Texto auxiliar abaixo do input
  required = false,   // Se o campo é obrigatório
  className = '',     // Classes CSS adicionais
  ...props            // Props adicionais do HTML input
}) => {
  // Estado para controlar se o input está focado
  const [setFocused] = useState(false)
  
  // Função que retorna as classes CSS baseadas no estado do input
  const getInputClasses = () => {
    // Classes base para todos os inputs
    let classes = 'w-full px-3 py-2 border rounded-md transition-all duration-200 focus:outline-none '
    
    // Aplica estilos de erro (borda vermelha)
    if (error) {
      classes += 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-200 '
    } 
    // Aplica estilos de sucesso (borda verde)
    else if (success) {
      classes += 'border-green-500 focus:border-green-500 focus:ring-2 focus:ring-green-200 '
    } 
    // Aplica estilos padrão (borda cinza, foco azul)
    else {
      classes += 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 '
    }
    
    // Se desabilitado, adiciona fundo cinza e cursor não permitido
    if (disabled) {
      classes += 'bg-gray-100 cursor-not-allowed opacity-60 '
    }
    
    // Se tem ícone, adiciona padding extra à esquerda
    if (icon) {
      classes += 'pl-10 '
    }
    
    // Retorna todas as classes combinadas
    return classes + className
  }

  return (
    <div className="w-full">
      {/* Renderiza o label se fornecido */}
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {/* Adiciona asterisco vermelho se campo obrigatório */}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      {/* Container relativo para posicionar o ícone absolutamente */}
      <div className="relative">
        {/* Renderiza ícone à esquerda se fornecido */}
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <div className="text-gray-400">
              {icon}
            </div>
          </div>
        )}
        
        {/* Campo de input principal */}
        <input
          type={type}                           // Tipo do input
          placeholder={placeholder}             // Texto placeholder
          disabled={disabled}                   // Estado desabilitado
          className={getInputClasses()}         // Classes dinâmicas
          onFocus={() => setFocused(true)}     // Define focado como true
          onBlur={() => setFocused(false)}     // Define focado como false
          {...props}                           // Props adicionais
        />
      </div>
      
      {/* Mensagem de erro com ícone */}
      {error && (
        <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
          {/* Ícone de erro (círculo com exclamação) */}
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
          </svg>
          {error}
        </p>
      )}
      
      {/* Mensagem de sucesso com ícone de check (só aparece se success=true e não houver erro) */}
      {success && !error && (
        <p className="mt-1 text-sm text-green-600 flex items-center gap-1">
          {/* Ícone de sucesso (check mark) */}
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
          </svg>
          Perfeito!
        </p>
      )}
      
      {/* Texto auxiliar (helper text) - só aparece se não houver erro */}
      {helper && !error && (
        <p className="mt-1 text-sm text-gray-500">{helper}</p>
      )}
    </div>
  )
}

export default Input
```

### `src/components/TaskList.jsx`

```jsx
// Componente que renderiza a lista de tarefas
// Props: tasks (array), onToggle (função), onDelete (função)
export default function TaskList({ tasks, onToggle, onDelete }) {
  // Se não há tarefas, exibe mensagem vazia
  if (tasks.length === 0) {
    return (
      <p className="text-center text-gray-400 py-8">
        Nenhuma tarefa ainda. Adicione uma acima!
      </p>
    );
  }

  return (
    // Container com Flexbox em coluna e espaçamento entre itens
    <div className="flex flex-col gap-3">
      {/* Mapeia cada tarefa para um item visual */}
      {tasks.map((task) => (
        <div
          key={task.id}  // Key única para React
          // Flexbox horizontal com itens centralizados
          className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
        >
          {/* Checkbox para marcar tarefa como concluída */}
          <input
            type="checkbox"
            checked={task.done}                // Estado do checkbox
            onChange={() => onToggle(task.id)} // Alterna estado ao clicar
            className="w-5 h-5 cursor-pointer accent-purple-600"
          />
          {/* Texto da tarefa com estilo condicional */}
          <p
            // flex-1 faz ocupar todo espaço disponível
            // Aplica line-through se tarefa concluída
            className={`flex-1 ${
              task.done ? "line-through text-gray-400" : "text-gray-800"
            }`}
          >
            {task.text}
          </p>
          {/* Botão de exclusão */}
          <button
            onClick={() => onDelete(task.id)} // Chama função de exclusão
            className="text-red-500 hover:text-red-700 text-sm px-2"
          >
            Excluir
          </button>
        </div>
      ))}
    </div>
  );
}
```

---

### `src/App.jsx`

```jsx
// Importa hooks do React para estado e efeitos colaterais
import { useState, useEffect } from "react";
// Importa componentes customizados
import Button from "./components/Button";
import Input from "./components/Input";
import TaskList from "./components/TaskList";

export default function App() {
  // Estado de tarefas - inicializado com dados do localStorage
  const [tasks, setTasks] = useState(() => {
    // Tenta recuperar tarefas salvas
    const saved = localStorage.getItem("tasks");
    // Se existir, parseia JSON; senão retorna array vazio
    return saved ? JSON.parse(saved) : [];
  });
  // Estado do texto do input de nova tarefa
  const [text, setText] = useState("");

  // Efeito que salva tarefas no localStorage sempre que o array mudar
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]); // Dependência: executa quando tasks mudar

  // Função para adicionar nova tarefa
  const addTask = (e) => {
    e.preventDefault(); // Previne reload da página
    if (!text.trim()) return; // Valida se texto não está vazio
    // Adiciona nova tarefa ao array com ID único baseado em timestamp
    setTasks([...tasks, { id: Date.now(), text, done: false }]);
    setText(""); // Limpa o input
  };

  // Função para alternar estado de conclusão da tarefa
  const toggleTask = (id) => {
    // Mapeia array alterando apenas a tarefa com o ID correspondente
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  // Função para excluir tarefa
  const deleteTask = (id) => {
    // Filtra array removendo a tarefa com o ID correspondente
    setTasks(tasks.filter((t) => t.id !== id));
  };

  // Calcula quantidade de tarefas pendentes (não concluídas)
  const pending = tasks.filter((t) => !t.done).length;

  return (
    // Container principal com altura mínima total e gradiente de fundo
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      {/* Container centralizado com largura máxima */}
      <div className="max-w-2xl mx-auto">
        {/* Cabeçalho com título e contador */}
        <header className="flex justify-between items-center p-6 bg-white rounded-lg shadow-md mb-6">
          {/* Lado esquerdo: título e subtítulo */}
          <div>
            <h1 className="text-3xl font-bold text-gray-800">TaskList</h1>
            <p className="text-sm text-gray-500">Organize suas tarefas</p>
          </div>
          {/* Lado direito: contador de tarefas pendentes */}
          <div className="text-center">
            <p className="text-4xl font-bold text-purple-600">{pending}</p>
            <p className="text-xs text-gray-500">pendentes</p>
          </div>
        </header>

        {/* Formulário para adicionar nova tarefa */}
        <form
          onSubmit={addTask}  // Chama addTask ao submeter
          className="flex gap-2 p-4 bg-white rounded-lg shadow-md mb-6"
        >
          {/* Input ocupa todo espaço disponível (flex-1) */}
          <div className="flex-1">
            <Input
              placeholder="Digite uma tarefa..."
              value={text}                        // Valor controlado
              onChange={(e) => setText(e.target.value)} // Atualiza estado
            />
          </div>
          {/* Botão de submit */}
          <Button type="submit">Adicionar</Button>
        </form>

        {/* Lista de tarefas */}
        <TaskList
          tasks={tasks}          // Array de tarefas
          onToggle={toggleTask}  // Função para alternar conclusão
          onDelete={deleteTask}  // Função para excluir
        />
      </div>
    </div>
  );
}
```

---

## 🎨 Flexbox no projeto

### No App (container principal)

- **Header**: `flex justify-between items-center` - separa título e contador
- **Form**: `flex gap-2` - input e botão ficam lado a lado
- **flex-1** no Input - faz ele ocupar todo espaço disponível

### No TaskList (cada item)

- **flex items-center gap-3** - alinha checkbox, texto e botão
- **flex-1** no texto - faz ele ocupar espaço entre checkbox e botão
- Responsivo automático - em telas pequenas mantém layout horizontal

---

## 🚀 Deploy na Vercel

### 1. Instalar CLI

```bash
npm i -g vercel
```

### 2. Login

```bash
vercel login
```

### 3. Deploy

```bash
vercel
```

### 4. Produção

```bash
vercel --prod
```

Pronto! Você terá uma URL tipo: `tasklist.vercel.app`

---

## ✅ Checklist

- [ ] Adicionar tarefas
- [ ] Marcar como concluída
- [ ] Excluir tarefas
- [ ] Contador de pendentes
- [ ] Dados persistem (localStorage)
- [ ] Layout responsivo com Flexbox
- [ ] Deploy na Vercel funcionando
- [ ] 3 componentes reutilizáveis (Button, Input, TaskList)

---

## 📐 Conceitos de Flexbox aplicados

| Classe Tailwind | O que faz | Onde usa |
|----------------|-----------|----------|
| `flex` | Ativa flexbox | Containers principais |
| `flex-col` | Itens em coluna | Lista de tarefas |
| `flex-1` | Ocupa espaço restante | Input e texto da tarefa |
| `justify-between` | Espaça itens nas extremidades | Header |
| `items-center` | Alinha verticalmente | Todos os containers |
| `gap-2` / `gap-3` | Espaçamento entre itens | Form e lista |

---

## ⚡ Desafios opcionais

- Filtro: Todas / Pendentes / Concluídas
- Editar texto da tarefa inline
- Botão "Limpar concluídas"
- Dark mode toggle
- Animações ao adicionar/remover
- Drag & drop para reordenar
