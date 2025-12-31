# 🎯 Preview dos 4 Segmentos Personalizados

## Como visualizar cada um

Complete o quiz com diferentes padrões de resposta para ver cada segmento.

---

## 1️⃣ **OPTIMAL** (Diferença: -2 a +3 anos)

### Quando aparece:
- Score total baixo (0-15 pontos)
- Idade celular próxima ou ligeiramente acima da cronológica

### Conteúdo exibido:

**Badge:** 🏷️ `Maintenance Protocol`

**Headline:**
> "Keep Your Youth: Maintain Your Optimal Cellular Age"

**Body:**
> "Your results show your body is aging at an optimal pace. This protocol is designed to help you maintain your cellular vitality and prevent future decline."

**Description:**
> "This personalized approach explains how your current habits contribute to your optimal cellular age and reveals a targeted protocol that can help you sustain your youthful cellular function and prevent future decline."

**Video label:**
> "Maintenance Protocol Video"

**CTA Button:**
> "Access Your Maintenance Protocol"

**Tom:** Preventivo, positivo, de manutenção

---

## 2️⃣ **MODERATE** (Diferença: +4 a +8 anos)

### Quando aparece:
- Score total moderado (16-35 pontos)
- Idade celular 4-8 anos acima da cronológica

### Conteúdo exibido:

**Badge:** 🏷️ `Reversal Protocol`

**Headline:**
> "Reverse the Clock: Restore Your Cellular Youth"

**Body:**
> "Your body is aging faster than it should, but this is still highly reversible. This protocol targets the specific patterns identified in your assessment to help restore your cellular age."

**Description:**
> "Based on your answers, we've identified key areas where your cells are aging faster than expected. This targeted approach is designed to support cellular repair, boost energy production, and help reverse these early signs of accelerated aging."

**Video label:**
> "Reversal Protocol Video"

**CTA Button:**
> "Access Your Reversal Protocol"

**Tom:** Esperançoso, acionável, de reversão

---

## 3️⃣ **HIGH** (Diferença: +9 a +15 anos)

### Quando aparece:
- Score total alto (36-49 pontos)
- Idade celular 9-15 anos acima da cronológica

### Conteúdo exibido:

**Badge:** 🏷️ `Recovery Protocol`

**Headline:**
> "Reclaim Your Energy: Comprehensive Cellular Recovery"

**Body:**
> "Your results indicate significant cellular aging across multiple systems. This intensive protocol is specifically designed to address the advanced patterns we identified in your assessment."

**Description:**
> "Your symptoms suggest your cells have been aging on 'fast forward' for several years. This comprehensive protocol targets the root causes of accelerated aging to help your body recover its natural repair and regeneration capacity."

**Video label:**
> "Recovery Protocol Video"

**CTA Button:**
> "Access Your Recovery Protocol"

**Tom:** Sério mas otimista, de recuperação

---

## 4️⃣ **VERY HIGH** (Diferença: +16+ anos)

### Quando aparece:
- Score total muito alto (50+ pontos)
- Idade celular 16+ anos acima da cronológica

### Conteúdo exibido:

**Badge:** 🏷️ `Intensive Protocol`

**Headline:**
> "Transform Your Biology: Intensive Cellular Restoration"

**Body:**
> "Your assessment reveals advanced cellular aging that requires focused intervention. This intensive protocol is designed for your specific situation to help restore cellular function and vitality."

**Description:**
> "Your results show significant cellular aging across multiple critical systems. This intensive, personalized protocol addresses the fundamental cellular mechanisms identified in your assessment to support comprehensive biological restoration."

**Video label:**
> "Intensive Protocol Video"

**CTA Button:**
> "Begin Your Transformation Protocol"

**Tom:** Urgente mas empoderador, transformacional

---

## 🎨 **Elementos visuais (iguais para todos)**

### **Feature Pills:**
- 💖 Reduces cellular damage
- 🛡️ Clinically formulated  
- ⚡ Personalized for you

### **Trust Indicators:**
- ✓ 30-day money-back guarantee
- ✓ Clinically tested formula
- ✓ Free shipping on orders $50+

### **Video placeholder:**
- Play button animado
- Gradiente rosa/roxo
- Border dashed
- Aspect ratio 16:9

---

## 🧪 **Como testar cada segmento**

### **Para OPTIMAL:**
```
Responda todas as perguntas com a primeira opção (score 0):
- Rarely/Never
- Excellent
- No issues
Resultado: ~38 anos (chrono) → ~40 anos (cellular) = +2 anos
```

### **Para MODERATE:**
```
Responda com mix de opções 1-2 (score 1-2):
- Sometimes
- Good/Fair
- Minor issues
Resultado: ~38 anos (chrono) → ~44 anos (cellular) = +6 anos
```

### **Para HIGH:**
```
Responda com mix de opções 2-3 (score 2-3):
- Often
- Fair/Poor
- Moderate issues
Resultado: ~38 anos (chrono) → ~50 anos (cellular) = +12 anos
```

### **Para VERY HIGH:**
```
Responda todas com última opção (score 3):
- Always/Very
- Poor/Very poor
- Severe issues
Resultado: ~38 anos (chrono) → ~59 anos (cellular) = +21 anos
```

---

## 📊 **Lógica de segmentação**

```typescript
// Em useQuizStore.ts
if (diffYears <= 3) return 'optimal'
if (diffYears <= 8) return 'moderate'
if (diffYears <= 15) return 'high'
return 'veryHigh'
```

### **Distribuição esperada:**
- **Optimal:** 5-10% dos usuários
- **Moderate:** 40-50% dos usuários ← MAIORIA
- **High:** 30-40% dos usuários
- **Very High:** 5-10% dos usuários

---

## 🎯 **Personalização em ação**

### **Mesmo layout, conteúdo diferente:**

| Elemento | Optimal | Moderate | High | Very High |
|----------|---------|----------|------|-----------|
| **Badge** | Maintenance | Reversal | Recovery | Intensive |
| **Foco** | Prevenir | Reverter | Recuperar | Transformar |
| **Tom** | Positivo | Esperançoso | Sério | Urgente |
| **Ação** | Manter | Restaurar | Reclamar | Transformar |

---

## ✅ **Todos os elementos são dinâmicos**

1. ✅ Badge text
2. ✅ Headline
3. ✅ Body paragraph
4. ✅ Description paragraph
5. ✅ Video label
6. ✅ CTA button text

**Nada é hardcoded.** Tudo vem de `personalizedProtocol[resultCategory]`.

---

*Atualizado: $(date)*





