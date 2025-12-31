# 📊 Sistema de Analytics - Guia Completo

## Visão Geral

Sistema completo de analytics para rastreamento do funil de quiz, permitindo análise detalhada do comportamento dos usuários e otimização de conversão.

## 🎯 Funcionalidades

### 1. **Dashboard de Analytics** (`/dev-dashboard`)

Acesse em: `http://localhost:3000/dev-dashboard`

**Métricas Principais:**
- 📈 **Total de Sessões**: Número total de visitantes que iniciaram o funil
- 🎯 **Taxa de Conclusão**: Porcentagem de usuários que completaram o quiz
- ⏱️ **Tempo Médio**: Duração média das sessões
- ✅ **Conclusões**: Total de quizzes completados

**Visualizações:**
- **Funil de Conversão**: Visualização step-by-step com drop-off entre páginas
- **Análise de Drop-off**: Identifica onde os usuários mais abandonam o funil
- **Sessões Recentes**: Lista detalhada das últimas 50 sessões
- **Detalhamento de Sessão**: Modal com todos os eventos de uma sessão específica

### 2. **Tracking Automático**

O sistema rastreia automaticamente:
- ✅ **Page Views**: Todas as páginas visitadas
- ✅ **Quiz Start**: Quando o usuário inicia o quiz
- ✅ **Question Answered**: Cada resposta do quiz (com score e resposta)
- ✅ **Quiz Complete**: Conclusão do quiz com idade celular e segmento
- ✅ **CTA Clicks**: Cliques em botões de ação (Start Quiz, View Protocol, etc.)

### 3. **Dados Armazenados**

Cada **Sessão** contém:
```typescript
{
  id: string                    // ID único da sessão
  startTime: number             // Timestamp de início
  endTime?: number              // Timestamp de fim (se sessão terminou)
  completed: boolean            // Se completou o quiz
  convertedToSales: boolean     // Se clicou em CTA de compra
  cellularAge?: number          // Idade celular calculada
  segment?: string              // Segmento (optimal, moderate, high, veryHigh)
  quizAnswers?: Record<...>     // Todas as respostas do quiz
  events: AnalyticsEvent[]      // Array de eventos da sessão
}
```

Cada **Evento** contém:
```typescript
{
  id: string
  sessionId: string
  timestamp: number
  eventType: 'page_view' | 'quiz_start' | 'question_answered' | 'quiz_complete' | 'cta_click' | 'exit'
  page: string
  metadata?: Record<string, any>  // Dados adicionais do evento
}
```

## 🚀 Como Usar

### Acessar o Dashboard

1. Navegue para `/dev-dashboard` ou clique em "Analytics Dashboard" no menu de navegação
2. Visualize as métricas em tempo real
3. Clique em qualquer sessão para ver detalhes completos
4. Use os botões:
   - **Atualizar**: Recarrega os dados
   - **Exportar JSON**: Baixa todos os dados em formato JSON
   - **Limpar Dados**: Remove todos os dados (irreversível)

### Exportar Dados

O botão "Exportar JSON" gera um arquivo contendo:
- Todas as métricas calculadas
- Todas as sessões completas
- Timestamp de exportação

Use este arquivo para:
- Backup dos dados
- Análise em ferramentas externas (Excel, Google Sheets, etc.)
- Integração com outros sistemas

### Integração Futura com Analytics Externo

O sistema está pronto para integração com:

**Google Analytics 4:**
```javascript
// Exemplo de integração
trackEvent('quiz_start', page) => gtag('event', 'quiz_start', {...})
```

**Facebook Pixel:**
```javascript
// Exemplo de integração
trackCTAClick(name, page) => fbq('track', 'Lead', {...})
```

**Custom API:**
```javascript
// Adicione no analyticsStore.ts
const sendToAPI = async (event) => {
  await fetch('/api/analytics', {
    method: 'POST',
    body: JSON.stringify(event)
  })
}
```

## 📊 Métricas Importantes para Marketing

### Taxa de Conversão por Etapa
```
Welcome → Quiz: X%
Quiz → Processing: Y%
Processing → Results: Z%
Results → Protocol: W%
```

### Drop-off Analysis
Identifique onde mais pessoas saem:
- Se alto drop-off no Welcome: Melhorar copy/value proposition
- Se alto drop-off no Quiz: Simplificar perguntas ou reduzir número
- Se alto drop-off no Results: Melhorar apresentação dos resultados
- Se alto drop-off no Protocol: Otimizar oferta/preço

### Tempo Médio por Página
- Muito baixo = usuários não estão engajados
- Muito alto = página muito complexa ou confusa

### Segmentação por Resultado
Analise qual segmento converte melhor:
- Optimal (baixo risco)
- Moderate (risco moderado)
- High (alto risco)
- Very High (risco muito alto)

## 🔧 Personalização

### Adicionar Novos Eventos

Edite `store/analyticsStore.ts` e adicione novos métodos:

```typescript
trackCustomEvent: (eventName: string, metadata?: any) => {
  get().trackEvent('custom', window.location.pathname, {
    eventName,
    ...metadata
  })
}
```

### Modificar Métricas

Edite o método `getMetrics()` em `store/analyticsStore.ts` para calcular novas métricas.

### Adicionar Filtros no Dashboard

Edite `app/dev-dashboard/page.tsx` para adicionar filtros por:
- Data range
- Segmento
- Status de conclusão
- etc.

## 💾 Armazenamento

**Atualmente:** LocalStorage (navegador)
- Dados persistem entre sessões
- Limitado ao navegador do usuário
- Não requer backend

**Para Produção (recomendado):** 
- Backend API para coletar eventos
- Banco de dados (PostgreSQL, MongoDB, etc.)
- Analytics externo (GA4, Mixpanel, Amplitude, etc.)

## 🎨 Dashboard Customization

O dashboard usa:
- **Framer Motion**: Animações suaves
- **Lucide Icons**: Ícones modernos
- **Tailwind CSS**: Estilização responsiva

Para personalizar cores/estilos, edite `app/dev-dashboard/page.tsx`.

## ⚡ Performance

- Tracking é assíncrono e não bloqueia UI
- LocalStorage é rápido para leitura/escrita
- Dashboard renderiza apenas últimas 50 sessões por padrão
- Modal de detalhes carrega dados sob demanda

## 🔒 Privacidade

- Não coleta dados pessoais identificáveis
- Não usa cookies de terceiros
- Dados armazenados localmente no navegador
- Usuário pode limpar dados a qualquer momento

## 📱 Responsividade

O dashboard é totalmente responsivo e funciona em:
- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## 🐛 Debug

Para debugar eventos em tempo real, abra o console:

```javascript
// Ver store completo
useAnalyticsStore.getState()

// Ver métricas
useAnalyticsStore.getState().getMetrics()

// Ver sessões
useAnalyticsStore.getState().getSessions()
```

## 📈 Próximos Passos

Sugestões de melhorias:
1. ✅ Integração com Google Analytics 4
2. ✅ Gráficos interativos (Chart.js, Recharts)
3. ✅ Exportação para CSV
4. ✅ Filtros por data range
5. ✅ Comparação entre períodos
6. ✅ Alerts automáticos (ex: taxa de conversão < 30%)
7. ✅ Heatmaps de cliques
8. ✅ Session replay

## 📞 Suporte

Para dúvidas ou customizações, consulte:
- `store/analyticsStore.ts` - Lógica de tracking
- `app/dev-dashboard/page.tsx` - Dashboard
- `lib/useAnalytics.ts` - Hooks helper

---

**Criado para otimização de funil de quiz de wellness/health**

