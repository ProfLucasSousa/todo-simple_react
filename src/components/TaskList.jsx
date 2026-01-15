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