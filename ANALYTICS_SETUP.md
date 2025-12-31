# 🎯 Analytics System - Quick Start

## ✅ Sistema Completo Implementado!

Acabei de criar um **sistema completo de analytics** para rastrear todo o seu funil de quiz!

## 📊 O que foi criado?

### 1. **Analytics Store** (`store/analyticsStore.ts`)
Sistema de rastreamento com Zustand que coleta:
- ✅ Visualizações de página
- ✅ Início do quiz  
- ✅ Respostas das perguntas (com scores)
- ✅ Conclusão do quiz (idade celular + segmento)
- ✅ Cliques em CTAs
- ✅ Sessões completas de usuários

### 2. **Dashboard de Analytics** (`/dev-dashboard`)
Interface visual completa com:
- 📈 **KPIs principais**: Total de sessões, taxa de conclusão, tempo médio
- 🎯 **Funil de conversão**: Visualização step-by-step com % de drop-off
- ⚠️ **Análise de drop-off**: Identifica onde usuários abandonam
- 📋 **Sessões recentes**: Lista detalhada das últimas 50 sessões
- 🔍 **Detalhamento**: Modal com todos os eventos de cada sessão
- 💾 **Export JSON**: Baixe todos os dados para análise externa
- 🗑️ **Limpar dados**: Reset completo

### 3. **Tracking Integrado**
Implementado em todas as páginas:
- ✅ `/welcome` - Track page view + CTA "Start Quiz"
- ✅ `/quiz` - Track quiz start + cada resposta
- ✅ `/processing` - Track page view + quiz completion
- ✅ `/results-sales` - Track page view + CTA "Access Protocol"
- ✅ `/results-protocol` - Track page view

### 4. **Hook Helper** (`lib/useAnalytics.ts`)
Facilitador para usar analytics em qualquer componente:
```typescript
import { usePageTracking, useAnalytics } from '@/lib/useAnalytics'

// Track automático da página
usePageTracking()

// Track de eventos customizados
const { trackCTAClick, trackQuestionAnswer } = useAnalytics()
```

## 🚀 Como Usar

### Passo 1: Acesse o Dashboard

```
http://localhost:3000/dev-dashboard
```

Ou navegue: **Menu → Analytics Dashboard**

### Passo 2: Teste o Funil

1. Abra `/welcome` em uma aba anônima (para simular novo usuário)
2. Complete o quiz inteiro
3. Volte ao dashboard e veja os dados!

### Passo 3: Analise as Métricas

**Métricas Chave:**
- **Taxa de Conclusão**: % de visitantes que completam o quiz
- **Drop-off por Página**: Onde as pessoas mais abandonam
- **Tempo Médio**: Quanto tempo levam no funil
- **Conversão por Segmento**: Qual segmento converte melhor

## 📈 Como Otimizar Seu Funil

### 1. Identifique Gargalos
Se a taxa de drop-off é alta em uma página específica:
- **Welcome** → Melhorar value proposition
- **Quiz** → Simplificar perguntas ou reduzir quantidade
- **Results** → Tornar resultados mais impactantes
- **Protocol** → Otimizar oferta/preço

### 2. Teste A/B
Use os dados para testar:
- Headlines diferentes na Welcome page
- Ordem das perguntas do quiz
- Diferentes apresentações de resultados
- Variações de preço/oferta

### 3. Analise por Segmento
Veja qual segmento tem:
- Maior taxa de conclusão
- Maior tempo no funil
- Melhor conversão

### 4. Otimize o Tempo
- Muito rápido = usuários não estão engajados
- Muito lento = fricção no processo

## 💡 Dicas de Uso

### Export para Análise Externa

1. Clique em "Exportar JSON"
2. Abra o arquivo JSON
3. Importe no Excel/Google Sheets/Python para análise avançada

### Limpar Dados de Teste

Durante desenvolvimento, limpe dados de teste:
1. Vá ao dashboard
2. Clique em "Limpar Dados"
3. Confirme

### Filtrar Sessões

No código, você pode filtrar sessões por:
```javascript
// Apenas sessões completadas
const completedSessions = sessions.filter(s => s.completed)

// Apenas de um segmento específico
const highRiskSessions = sessions.filter(s => s.segment === 'high')

// Últimas 24 horas
const recent = sessions.filter(s => 
  Date.now() - s.startTime < 24 * 60 * 60 * 1000
)
```

## 🔌 Próximas Integrações Possíveis

### Google Analytics 4
```javascript
// Em analyticsStore.ts
trackEvent: (type, page, meta) => {
  // Track interno
  ...
  
  // Enviar para GA4
  if (typeof gtag !== 'undefined') {
    gtag('event', type, {
      page_path: page,
      ...meta
    })
  }
}
```

### Facebook Pixel
```javascript
trackCTAClick: (name, page) => {
  ...
  
  // Enviar para Facebook
  if (typeof fbq !== 'undefined') {
    fbq('track', 'Lead', { cta: name })
  }
}
```

### Custom Backend API
```javascript
trackEvent: async (type, page, meta) => {
  ...
  
  // Enviar para seu backend
  await fetch('/api/analytics', {
    method: 'POST',
    body: JSON.stringify({ type, page, meta })
  })
}
```

## 📊 Estrutura de Dados

### Sessão
```typescript
{
  id: "session_1234567890_abc123"
  startTime: 1234567890123
  endTime: 1234567900123
  completed: true
  convertedToSales: false
  cellularAge: 45
  segment: "moderate"
  quizAnswers: {
    "skin-aging": { answer: "Some fine lines", score: 3 },
    "daily-energy": { answer: "Often tired", score: 5 }
  }
  events: [...]
}
```

### Evento
```typescript
{
  id: "event_1234567890_xyz789"
  sessionId: "session_1234567890_abc123"
  timestamp: 1234567891000
  eventType: "question_answered"
  page: "/quiz"
  metadata: {
    questionId: "skin-aging"
    answer: "Some fine lines"
    score: 3
  }
}
```

## 🎨 Personalização

### Adicionar Novas Métricas

Edite `getMetrics()` em `store/analyticsStore.ts`:

```typescript
getMetrics: () => {
  const { sessions } = get()
  
  // Sua métrica customizada
  const avgCellularAge = sessions
    .filter(s => s.cellularAge)
    .reduce((sum, s) => sum + s.cellularAge!, 0) / sessions.length
  
  return {
    ...existingMetrics,
    avgCellularAge
  }
}
```

### Adicionar Novos Eventos

```typescript
trackNewsletterSignup: (email: string) => {
  get().trackEvent('newsletter_signup', window.location.pathname, {
    email: email.substring(0, 3) + '***' // Privacidade
  })
}
```

## 🔒 Privacidade & LGPD

O sistema atual:
- ✅ Não coleta dados pessoais identificáveis
- ✅ Armazena dados apenas no navegador do usuário
- ✅ Usuário pode limpar dados a qualquer momento
- ✅ Não usa cookies de terceiros

Para produção, considere:
- Adicionar consent banner
- Permitir opt-out
- Anonimizar IPs (se enviar para backend)

## 📱 Responsividade

O dashboard funciona perfeitamente em:
- 💻 Desktop (layout completo)
- 📱 Tablet (layout adaptado)
- 📱 Mobile (layout vertical)

## ⚡ Performance

- Tracking é não-bloqueante (async)
- Dashboard renderiza máximo 50 sessões
- LocalStorage é rápido (<10ms leitura/escrita)
- Animações otimizadas com Framer Motion

## 🐛 Debug

Console do navegador:
```javascript
// Ver store
window.__ANALYTICS__ = useAnalyticsStore.getState()

// Forçar nova sessão
useAnalyticsStore.getState().startSession()

// Ver métricas
console.log(useAnalyticsStore.getState().getMetrics())
```

## 📞 Suporte

Documentação completa em: `ANALYTICS_GUIDE.md`

---

**🎉 Pronto para usar! Acesse `/dev-dashboard` agora mesmo!**

