# Diário de Bordo (PWA)

Esse projeto é um aplicativo web simples chamado **Diário de Bordo**, onde o usuário pode adicionar, visualizar e excluir anotações do dia.

Ele também funciona como um **PWA**, podendo ser instalado no celular e funcionar offline.

---

## Funcionalidades

- Adicionar entradas com título, descrição e data
- Listar as entradas na tela
- Excluir entradas
- Salvar os dados no navegador (localStorage)
- Funcionar offline (PWA)
- Permitir instalação na tela inicial

---

## Tecnologias usadas

- HTML
- CSS
- JavaScript
- LocalStorage
- Service Worker
- Manifest (PWA)

---

## Como funciona

- O usuário escreve uma entrada
- Clica em adicionar
- Os dados ficam salvos no navegador
- Mesmo fechando o site, os dados continuam lá
- Pode instalar o app no celular

---

## Estrutura do projeto

index.html  
style.css  
script.js  
manifest.json  
service-worker.js  
/icons  

---

# Otimização de Performance

Para essa atividade foi utilizado o Lighthouse do Chrome DevTools para analisar o desempenho da aplicação.

## Resultado inicial

- Performance: 89
- Accessibility: 77
- Best Practices: 100
- SEO: 90

## Problemas encontrados

- JavaScript bloqueando o carregamento
- Falta de labels nos inputs
- Problema no carregamento dos ícones do manifest

## Melhorias aplicadas

- Adicionado `defer` no script
- Adição de labels nos inputs
- Correção dos ícones
- Pequenas melhorias no carregamento

## Resultado final

- Performance: 100
- Accessibility: 97
- Best Practices: 100
- SEO: 90

---

## Autor

Feito por Vitinho