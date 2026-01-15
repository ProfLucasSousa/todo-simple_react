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