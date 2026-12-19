export const services = [
['estrategia-de-produto','Estratégia de Produto','Pensar'],['design-de-produto','Design de Produto','Pensar'],['crescimento-de-produto','Crescimento de Produto','Pensar'],['marca-e-sites','Marca e Sites','Pensar'],
['visao-de-negocio','Visão de Negócio','Negócio'],['estrategia-comercial','Estratégia Comercial','Negócio'],['lancamento','Lançamento','Negócio'],['crescimento-comercial','Crescimento Comercial','Negócio'],
['desenvolvimento-web-mobile','Desenvolvimento Web e Mobile','Construir'],['ia-e-automacao','IA e Automação','Construir'],['dados-e-nuvem','Dados e Nuvem','Construir'],['modernizacao-e-cuidado','Modernização e Cuidado','Construir'],
['seguranca-e-confiabilidade','Segurança e Confiabilidade','Operar'],['lideranca-fracionada','Liderança Fracionada','Operar'],['sistemas-de-entrega','Sistemas de Entrega','Operar'],['adocao-de-ia','Adoção de IA','Operar'],['auditoria-produto-tecnologia','Auditoria de Produto e Tecnologia','Operar']
].map(([slug,title,group],i)=>({slug,title,group,index:i+1}));
export const solutions = [
['mapeamento-de-oportunidade','Mapeamento de Oportunidade','MOLDAR'],['identidade-de-marca','Identidade de Marca','MOLDAR'],['site-institucional','Site Institucional','MOLDAR'],['design-de-produto-servico','Design de Produto e Serviço','MOLDAR'],['design-system-pronto-ia','Design System Pronto para IA','MOLDAR'],
['validacao-de-ideia','Validação de Ideia','VALIDAR'],['sprint-de-visao','Sprint de Visão do Produto','VALIDAR'],['teste-de-produto','Teste de Produto','VALIDAR'],['kickoff-startup','Kick-off de Startup','VALIDAR'],
['mvp','MVP','CONSTRUIR'],['aplicacao-web','Aplicação Web','CONSTRUIR'],['aplicativo-mobile','Aplicativo Mobile','CONSTRUIR'],['ecommerce','E-commerce','CONSTRUIR'],['ferramentas-internas','Ferramentas Internas','CONSTRUIR'],['agentes-ia-automacao','Agentes de IA e Automação','CONSTRUIR'],['integracoes-e-dados','Integrações e Dados','CONSTRUIR'],
['auditoria-de-produto','Auditoria de Produto','OPERAR'],['auditoria-tecnica','Auditoria Técnica','OPERAR'],['auditoria-saas','Auditoria SaaS','OPERAR'],['modernizacao','Modernização','OPERAR'],['performance-e-escala','Performance e Escala','OPERAR'],['crescimento','Crescimento','OPERAR'],['cuidado-e-manutencao','Cuidado e Manutenção','OPERAR']
].map(([slug,title,stage],i)=>({slug,title,stage,index:i+1}));
export const industries = [
['startups','Startups'],['saas-b2b-dados-ia','SaaS B2B, Dados e IA'],['fintech','Fintech'],['saude','Saúde'],['ecommerce-marketplaces','E-commerce e Marketplaces'],['telecom','Telecom'],['rh-recrutamento','RH e Recrutamento'],['imobiliario','Imobiliário'],['varejo-fmcg','Varejo e FMCG'],['ciencia-pesquisa-publico','Ciência, Pesquisa e Setor Público']
].map(([slug,title],i)=>({slug,title,index:i+1}));
export const stages=['SINAL','IDEIA','VALIDAÇÃO','FORMA','CONSTRUÇÃO','OPERAÇÃO','APRENDIZADO','CRESCIMENTO'];
export const serviceDescriptions: Record<string,string> = {
'estrategia-de-produto':'Estratégia de produto para priorizar atendimento, agendamento e automação no WhatsApp pelo impacto na operação, com roadmap claro e decisão humana.',
'design-de-produto':'Design de produto para fluxos de atendimento e agendamento simples de usar, testáveis com a equipe e prontos para virar sistema.',
'crescimento-de-produto':'Crescimento de produto com métricas de atendimento, conversão e retenção para evoluir o que já está no ar sem retrabalho.',
'marca-e-sites':'Marca e sites que explicam sua oferta com clareza e levam o visitante direto ao atendimento e ao agendamento no WhatsApp.',
'visao-de-negocio':'Visão de negócio para transformar conversas, agenda e operação em um plano de automação com prioridades e resultado mensurável.',
'estrategia-comercial':'Estratégia comercial para responder mais rápido, qualificar pedidos e converter conversas do WhatsApp em agendamentos e vendas.',
'lancamento':'Lançamento de produto ou fluxo de atendimento com teste controlado, regras claras e acompanhamento das primeiras conversas.',
'crescimento-comercial':'Crescimento comercial com follow-up automático, lembretes e métricas de conversão para não perder cliente por demora na resposta.',
'desenvolvimento-web-mobile':'Desenvolvimento web e mobile sob medida: agenda, cadastro, atendimento e relatórios integrados ao WhatsApp da sua empresa.',
'ia-e-automacao':'IA e automação para atendimento e agendamento no WhatsApp, com regras da sua empresa e transferência para humano quando necessário.',
'dados-e-nuvem':'Dados e nuvem organizados para o atendimento enxergar histórico, agenda e status do cliente sem planilha espalhada.',
'modernizacao-e-cuidado':'Modernização e cuidado de sistemas existentes para o atendimento e o agendamento funcionarem sem travar a operação.',
'seguranca-e-confiabilidade':'Segurança e confiabilidade para agentes de atendimento, dados de clientes e integrações, com limites claros para a IA.',
'lideranca-fracionada':'Liderança fracionada de produto e tecnologia para conduzir automação de atendimento e agendamento sem contratar um time inteiro.',
'sistemas-de-entrega':'Sistemas de entrega com etapas, responsáveis e prazos claros para colocar automação e produto no ar sem improviso.',
'adocao-de-ia':'Adoção de IA na equipe: treinamento, regras de atendimento e revisão de conversas para usar automação com confiança.',
'auditoria-produto-tecnologia':'Auditoria de produto e tecnologia para achar onde atendimento, agendamento e sistema travam — e o que corrigir primeiro.'
};
export const solutionDescriptions: Record<string,string> = {
'mapeamento-de-oportunidade':'Mapeamento de oportunidade para descobrir qual conversa, agendamento ou tarefa manual automatizar primeiro com maior retorno.',
'identidade-de-marca':'Identidade de marca coerente do site ao WhatsApp, para o cliente reconhecer e confiar na sua empresa em cada atendimento.',
'site-institucional':'Site institucional rápido e claro, feito para apresentar a oferta e levar o visitante ao agendamento no WhatsApp.',
'design-de-produto-servico':'Design de produto e serviço para desenhar a jornada completa: primeiro contato, agendamento, atendimento e follow-up.',
'design-system-pronto-ia':'Design system pronto para IA: componentes e padrões para construir telas e fluxos de atendimento com consistência e velocidade.',
'validacao-de-ideia':'Validação de ideia com protótipo testável antes de investir no sistema completo de atendimento ou agendamento.',
'sprint-de-visao':'Sprint de visão do produto para alinhar problema, público e primeira entrega de automação em poucos dias de trabalho focado.',
'teste-de-produto':'Teste de produto com usuários e equipe reais para validar fluxo de atendimento e agendamento antes do lançamento.',
'kickoff-startup':'Kick-off de startup com escopo, roadmap e primeira versão enxuta para começar a atender e vender sem construir demais.',
'mvp':'MVP focado no fluxo essencial — atender, agendar ou vender — para validar com clientes reais e evoluir com dados.',
'aplicacao-web':'Aplicação web sob medida para agenda, atendimento, cadastro e relatórios, integrada ao WhatsApp e às suas ferramentas.',
'aplicativo-mobile':'Aplicativo mobile quando o cliente ou a equipe precisam de agenda e atendimento na mão, sem depender só do navegador.',
'ecommerce':'E-commerce com atendimento e follow-up no WhatsApp para recuperar carrinhos e responder dúvidas antes da compra.',
'ferramentas-internas':'Ferramentas internas para a equipe organizar agenda, tarefas e atendimentos sem planilha e sem retrabalho.',
'agentes-ia-automacao':'Agentes de IA e automação para responder, agendar, lembrar e fazer follow-up no WhatsApp, com humano no comando.',
'integracoes-e-dados':'Integrações e dados conectando WhatsApp, agenda, CRM e planilhas para o atendimento enxergar o cliente inteiro.',
'auditoria-de-produto':'Auditoria de produto para encontrar fricção no atendimento e no agendamento e priorizar correções pelo impacto.',
'auditoria-tecnica':'Auditoria técnica de código, integrações e segurança para o sistema de atendimento escalar sem surpresa.',
'auditoria-saas':'Auditoria SaaS de produto, operação e métricas para reduzir churn e melhorar a experiência de atendimento do cliente.',
'modernizacao':'Modernização de sistema legado mantendo a operação no ar, com atendimento e agenda migrando por etapas seguras.',
'performance-e-escala':'Performance e escala para site e sistema aguentarem mais acessos, conversas e agendamentos sem lentidão.',
'crescimento':'Crescimento com experimentos de conversão, follow-up automático e métricas para transformar conversa em cliente.',
'cuidado-e-manutencao':'Cuidado e manutenção contínuos: ajustes de respostas, revisão de conversas e evolução do agente mês a mês.'
};
export const industryDescriptions: Record<string,string> = {
'startups':'Para startups: atendimento e agendamento no WhatsApp com IA para validar rápido, responder sem equipe grande e crescer com métricas.',
'saas-b2b-dados-ia':'Para SaaS B2B, dados e IA: qualificação de leads, agendamento de demos e follow-up automático com transferência para o time comercial.',
'fintech':'Para fintechs: atendimento rápido e seguro, agendamento com especialistas e follow-up com regras claras e humano no comando.',
'saude':'Para saúde: agendamento, confirmação e lembrete no WhatsApp com IA, reduzindo faltas e liberando a recepção para o paciente.',
'ecommerce-marketplaces':'Para e-commerce e marketplaces: respostas sobre pedidos, recuperação de carrinho e follow-up no WhatsApp para vender mais.',
'telecom':'Para telecom: atendimento de suporte e vendas no WhatsApp, agendamento de instalação e lembretes automáticos para o cliente.',
'rh-recrutamento':'Para RH e recrutamento: triagem inicial, agendamento de entrevistas e lembretes automáticos para candidatos e recrutadores.',
'imobiliario':'Para imobiliário: qualificação de interessados, agendamento de visitas e follow-up no WhatsApp para não perder nenhum lead.',
'varejo-fmcg':'Para varejo e FMCG: atendimento sobre produtos e pedidos, agendamento de retirada e campanhas de follow-up no WhatsApp.',
'ciencia-pesquisa-publico':'Para ciência, pesquisa e setor público: atendimento ao cidadão e ao participante, agendamento e lembretes com registro organizado.'
};
