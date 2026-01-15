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