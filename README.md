# Fortelis Capital

Site institucional oficial da Fortelis Capital S.A. — securitização de créditos e estruturação financeira.

## Arquitetura

Site estático publicado via GitHub Pages, com domínio próprio forteliscapital.com.

- index.html: homepage
- sobre.html: institucional
- solucoes.html: visão geral das soluções
- solucao-*.html: detalhamento das frentes comerciais
- governanca.html: governança, transparência e privacidade
- contato.html: formulário comercial com validação client-side
- privacidade.html e termos.html: documentos legais
- fortelis.css: Design System compartilhado
- fortelis.js: navegação, animações, máscaras e validação
- sitemap.xml e robots.txt: SEO técnico

## Formulário comercial

O formulário não possui backend/CRM conectado. Os dados são validados e processados localmente, o resumo é preparado no navegador e o visitante é direcionado ao Instagram oficial @forteliscapital para concluir o envio. O site não simula confirmação de envio.

## Segurança

O frontend não contém credenciais. Uma política CSP básica é aplicada via meta tag. Cabeçalhos HTTP adicionais dependem da camada de CDN/proxy, pois GitHub Pages não permite configuração nativa de headers por arquivo.

## Dados confirmados

- Fortelis Capital S.A.
- CNPJ 70.084.929/0001-21
- Guarulhos/SP
- Atividade principal informada: Securitização de Créditos
- CNAE 6492100
- Instagram: @forteliscapital
