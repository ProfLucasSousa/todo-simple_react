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