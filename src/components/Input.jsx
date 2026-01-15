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