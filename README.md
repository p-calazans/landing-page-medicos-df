# Landing Page - Planejamento Tributário para Médicos DF

## 📋 Sobre o Projeto

Landing page desenvolvida para a **Rocha & Calazans - Serviços Financeiros Corporativos**, consultoria boutique especializada em estratégia tributária para médicos autônomos de Brasília.

### Funcionalidades Principais

- ✅ Calculadora interativa de economia tributária
- ✅ Design responsivo (mobile-first)
- ✅ FAQ accordion interativo
- ✅ Formulário de captura de leads
- ✅ Performance otimizada
- ✅ Zero dependências externas (vanilla JS)

---

## 🚀 Como Visualizar

### Opção 1: Abrir Direto no Navegador

1. Navegue até a pasta `landing-page-medicos-df`
2. Abra o arquivo `index.html` no seu navegador preferido
3. Pronto! A página está funcionando

### Opção 2: Servidor Local (Recomendado)

Para evitar problemas com CORS e testar funcionalidades completas:

**Com Python:**
```bash
cd landing-page-medicos-df
python3 -m http.server 8000
```
Acesse: http://localhost:8000

**Com Node.js (npx):**
```bash
cd landing-page-medicos-df
npx serve
```

**Com VS Code:**
- Instale a extensão "Live Server"
- Clique com botão direito em `index.html`
- Selecione "Open with Live Server"

---

## 📱 Teste Responsivo

### No Desktop
A página se adapta automaticamente a telas maiores.

### No Mobile
Para testar o layout mobile sem dispositivo:

1. Abra a página no Chrome/Firefox
2. Pressione `F12` para abrir DevTools
3. Clique no ícone de dispositivo móvel (ou `Ctrl+Shift+M`)
4. Selecione um dispositivo (ex: iPhone 12, Samsung Galaxy S21)

---

## 📂 Estrutura de Arquivos

```
landing-page-medicos-df/
├── index.html           # Página principal
├── css/
│   └── styles.css       # Estilos responsivos
├── js/
│   ├── calculadora.js   # Lógica da calculadora
│   └── faq.js          # Accordion do FAQ
└── README.md           # Este arquivo
```

---

## 🔧 Configurações Necessárias

### 1. Formspree (Captura de Leads)

**Status atual:** Desabilitado (simulação no console)

**Para ativar:**
1. Crie uma conta em https://formspree.io
2. Crie um novo formulário
3. Copie o Form ID
4. Edite `js/calculadora.js`, linha ~90:
   ```javascript
   // Descomente e substitua YOUR_FORM_ID
   fetch('https://formspree.io/f/YOUR_FORM_ID', {
   ```

### 2. Calendly (Agendamento)

**Status atual:** Link genérico (https://calendly.com)

**Para ativar:**
1. Crie uma conta em https://calendly.com
2. Configure um evento de 15 minutos
3. Copie seu link de agendamento
4. Edite `index.html`, linha ~297:
   ```html
   <a href="SEU_LINK_CALENDLY" target="_blank" class="cta-button cta-primary cta-calendly">
   ```

### 3. Google Analytics (Opcional)

**Para ativar:**
1. Crie uma propriedade no Google Analytics 4
2. Copie o código de tracking
3. Adicione antes de `</head>` no `index.html`:
   ```html
   <!-- Google Analytics -->
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'G-XXXXXXXXXX');
   </script>
   ```

---

## 🎨 Personalização

### Cores

Edite as variáveis CSS em `css/styles.css` (linhas 15-25):
```css
:root {
    --color-primary: #2563EB;      /* Azul principal */
    --color-success: #10B981;      /* Verde sucesso */
    --color-danger: #DC2626;       /* Vermelho */
    --color-accent: #7C3AED;       /* Roxo destaque */
}
```

### Textos

Todos os textos podem ser editados diretamente no `index.html`. Principais seções:
- **Headline:** Linha ~44
- **Sub-headline:** Linha ~49
- **Calculadora:** Linhas ~80-300
- **FAQ:** Linhas ~340-410

### Lógica da Calculadora

Para ajustar percentuais de impostos, edite `js/calculadora.js`, função `calcularEconomia()` (linhas 30-55).

---

## ✅ Checklist Pré-Lançamento

- [ ] Testar calculadora em 5+ cenários diferentes
- [ ] Validar responsividade em mobile e desktop
- [ ] Configurar Formspree para captura de leads
- [ ] Configurar link Calendly correto
- [ ] Adicionar Google Analytics (opcional)
- [ ] Atualizar informações de contato no footer
- [ ] Testar em Chrome, Firefox, Safari
- [ ] Verificar performance no PageSpeed Insights

---

## 📊 Métricas Esperadas (90 dias)

### Cenário Realista
- Visitas: 15-25/mês
- Taxa conclusão calculadora: 25%
- Leads capturados: 3-6/mês
- Reuniões agendadas: 1-2/mês

### Como Monitorar
1. Google Analytics (visitas, tempo na página, taxa rejeição)
2. Formspree dashboard (leads capturados)
3. Calendly (reuniões agendadas)

---

## 🚀 Deploy (Produção)

### Opção 1: GitHub Pages (Grátis)
1. Crie um repositório no GitHub
2. Faça upload dos arquivos
3. Vá em Settings > Pages
4. Selecione branch main
5. Site estará em: `https://SEU-USUARIO.github.io/NOME-REPO`

### Opção 2: Vercel (Grátis)
1. Crie conta em https://vercel.com
2. Conecte com GitHub ou faça upload manual
3. Deploy automático
4. Site estará em: `https://SEU-PROJETO.vercel.app`

### Domínio Personalizado
- Registre em https://registro.br
- Aponte DNS para GitHub Pages ou Vercel
- Custo: ~R$ 40/ano

---

## 🐛 Troubleshooting

### Calculadora não está calculando
- Verifique se `js/calculadora.js` está carregando (veja Console do navegador)
- Certifique-se de que todos os campos estão preenchidos

### Layout quebrado no mobile
- Verifique se a meta tag viewport está presente no HTML
- Teste em diferentes navegadores/dispositivos

### Leads não estão sendo capturados
- Verifique configuração do Formspree
- Veja erros no Console (F12)

---

## 📝 Changelog

### Versão 1.0 (22/04/2026)
- ✅ Landing page completa com todas as seções
- ✅ Calculadora funcional
- ✅ Design responsivo mobile-first
- ✅ FAQ interativo
- ✅ Performance otimizada

---

## 📞 Suporte

Para dúvidas ou sugestões sobre o desenvolvimento:
- Documentação completa: `landing-page-spec.md`
- Issues técnicos: Verifique Console do navegador (F12)

---

**Desenvolvido com ❤️ para Rocha & Calazans - Serviços Financeiros Corporativos**
