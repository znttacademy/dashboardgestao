## Diagnóstico

O widget "Distribuição por Plataforma" calcula **leads exclusivamente a partir de `rdDeals`** (CRM RD Station) — `rdDeals.forEach(d => acc[p].leads += 1)`.

Problema: o restante do dashboard (KPI "Leads", gráficos de performance) usa **leads do Meta** (vindo de `insight_actions` → `tabLeads`). Resultado: enquanto o KPI principal mostra centenas de leads (Meta), o widget mostra **0** porque o CRM pode não ter deals no período filtrado, ou tem muito menos. Conversão também fica 0% porque depende de `leads > 0`.

Confirmado no banco: existem deals no CRM, mas o volume é muito menor que o de leads do Meta — e em determinados dias/contas pode ser 0.

## Solução proposta

Alinhar a fonte de leads do widget com o restante do dashboard:

- **Meta**: usar `tabLeads` agregado por conta (já calculado no componente a partir de `insight_actions`) em vez de contar `rdDeals` Meta. É o mesmo número do KPI "Leads".
- **Google / Orgânico / Não encontrado**: continuar usando `rdDeals` classificados por `inferPlatform` (única fonte para esses canais — o app não ingere Google Ads).
- **Vendas e Receita**: continuam vindo de `sales` (sem mudança).
- **Conversão por plataforma**: `sales / leads * 100` com a nova base de leads (vai destravar a conversão do Meta).
- **Conv. média ponderada** no topo: recalcular com o novo total de leads.

Filtro de exibição mantém o comportamento atual (esconde "Não encontrado" se 0 leads e 0 vendas).

## Arquivo

`src/components/dashboard/widgets/DefaultDashboardContent.tsx` — apenas o `useMemo` de `platformBreakdown` (linhas ~272-298). Nenhuma mudança em hooks, schema ou outros widgets.

## Fora do escopo

- Não vou alterar `useRDDealsForPeriod`, regras de plataforma, nem o cálculo de leads do Meta.
- Não vou adicionar novas plataformas.
- Layout, abas e ícones permanecem como estão.
