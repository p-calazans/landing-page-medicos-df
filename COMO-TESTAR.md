# 🚀 GUIA RÁPIDO - Como Visualizar a Landing Page

## Método Mais Simples (Recomendado)

1. **Abra o arquivo `index.html`** diretamente no seu navegador:
   - Localize o arquivo `index.html` na pasta `landing-page-medicos-df`
   - Clique duas vezes OU
   - Clique com botão direito > Abrir com > Navegador de sua preferência

2. **Pronto!** A página já estará funcionando com todas as funcionalidades:
   - Calculadora interativa ✅
   - Scroll suave ✅
   - FAQ expansível ✅
   - Layout responsivo ✅

---

## Para Testar no Mobile

### Sem Celular (Simulação no Computador)

1. Abra a página no navegador (Chrome ou Firefox)
2. Pressione **F12** (abre ferramentas de desenvolvedor)
3. Clique no **ícone de celular** (canto superior esquerdo) OU pressione **Ctrl+Shift+M**
4. Selecione um dispositivo na barra superior:
   - iPhone 12/13/14
   - Samsung Galaxy S21
   - iPad
5. Navegue pela página e veja como fica no mobile!

### Com Celular Real

**Opção A - Servidor Local:**
1. No computador, abra o terminal na pasta do projeto
2. Execute: `python3 -m http.server 8000`
3. Descubra o IP do seu computador:
   - Windows: `ipconfig` (procure IPv4)
   - Mac/Linux: `ifconfig` ou `ip addr`
4. No celular (mesma rede Wi-Fi), abra: `http://SEU-IP:8000`

**Opção B - Upload Temporário:**
1. Faça upload dos arquivos para o GitHub Pages ou Vercel (veja README.md)
2. Acesse o link gerado no celular

---

## Testando as Funcionalidades

### 1. Calculadora
- Mova o **slider** (renda mensal)
- Selecione um **regime tributário**
- Digite um **email** (pode ser fictício para teste: teste@teste.com)
- Clique em **"Ver Minha Economia Agora"**
- O resultado deve aparecer com animação! 💰

### 2. FAQ
- Role até a seção "Perguntas Frequentes"
- Clique em qualquer pergunta
- Ela deve expandir/recolher com animação suave

### 3. Scroll Suave
- No topo da página, clique em **"Calcular Minha Economia Agora"**
- A página deve rolar suavemente até a calculadora

---

## Verificando se Está Tudo OK

### ✅ Checklist Visual
- [ ] Header fixo no topo ao rolar página
- [ ] Headline grande e legível
- [ ] Calculadora com slider funcional
- [ ] Valores atualizando ao mover slider
- [ ] Botão "Ver Minha Economia" visível
- [ ] Resultado aparece após calcular
- [ ] FAQ expandindo/recolhendo
- [ ] Footer com informações de contato
- [ ] No mobile: tudo legível sem zoom

### 🐛 Se Algo Não Funcionar
1. Abra o **Console do navegador** (F12 > aba Console)
2. Veja se há erros em vermelho
3. Verifique se todos os arquivos estão na estrutura correta:
   ```
   landing-page-medicos-df/
   ├── index.html
   ├── css/styles.css
   └── js/calculadora.js
   └── js/faq.js
   ```

---

## Próximos Passos

Depois de testar e validar que está tudo funcionando:

1. **Personalize os textos** (edite `index.html`)
2. **Ajuste as cores** (edite `css/styles.css`)
3. **Configure Formspree** para capturar leads de verdade
4. **Configure Calendly** com seu link real
5. **Faça deploy** (GitHub Pages ou Vercel - veja README.md)

---

**Tudo funcionando? Ótimo! 🎉**

Qualquer dúvida, consulte o **README.md** para instruções detalhadas.
