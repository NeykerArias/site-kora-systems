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
