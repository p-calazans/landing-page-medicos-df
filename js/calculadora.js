// ==========================================
// CALCULADORA DE ECONOMIA TRIBUTÁRIA
// ==========================================

// Atualizar display do slider
const sliderRenda = document.getElementById('sliderRenda');
const rendaDisplay = document.getElementById('rendaDisplay');

sliderRenda.addEventListener('input', function() {
    const valor = parseInt(this.value);
    rendaDisplay.textContent = formatarMoeda(valor) + '/mês';
});

// Função para scroll suave até calculadora
function scrollToCalculator() {
    const calculatorSection = document.getElementById('calculadora');
    calculatorSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

// Validação de email
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Formatação de moeda
function formatarMoeda(valor) {
    return 'R$ ' + parseFloat(valor).toLocaleString('pt-BR', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
}

// Cálculo da economia
function calcularEconomia(rendaMensal, regimeAtual) {
    let impostoAtual, impostoOtimizado;
    
    // Cálculo imposto ATUAL baseado no regime
    if (regimeAtual === "pf_autonomo") {
        // PF: IRPF 27,5% + INSS 20% + ISS 5% = 52,5%
        impostoAtual = rendaMensal * 0.525;
    } 
    else if (regimeAtual === "pj_cnpj") {
        // PJ subótima: Anexo V 15,5% (assumindo sem otimização Fator R)
        impostoAtual = rendaMensal * 0.155;
    } 
    else if (regimeAtual === "clt_hibrido") {
        // Híbrido: média ponderada PF + CLT
        impostoAtual = rendaMensal * 0.35;
    }
    
    // Cálculo imposto OTIMIZADO: PJ Anexo III com Fator R
    // Faixa 1 Anexo III: 6% (simplificação)
    impostoOtimizado = rendaMensal * 0.06;
    
    // Cálculos derivados
    let economiaMensal = impostoAtual - impostoOtimizado;
    let economiaAnual = economiaMensal * 12;
    let percentualAtual = ((impostoAtual / rendaMensal) * 100).toFixed(1);
    let percentualOtimizado = ((impostoOtimizado / rendaMensal) * 100).toFixed(1);
    
    return {
        rendaMensal: rendaMensal,
        impostoAtual: impostoAtual,
        impostoOtimizado: impostoOtimizado,
        percentualAtual: percentualAtual,
        percentualOtimizado: percentualOtimizado,
        economiaMensal: economiaMensal,
        economiaAnual: economiaAnual
    };
}

// Exibir resultado
function exibirResultado(resultado) {
    // Preencher valores
    document.getElementById('rendaMensalDisplay').textContent = formatarMoeda(resultado.rendaMensal);
    document.getElementById('impostoAtualDisplay').textContent = formatarMoeda(resultado.impostoAtual);
    document.getElementById('percentualAtualDisplay').textContent = '(~' + resultado.percentualAtual + '% da sua renda)';
    document.getElementById('impostoOtimizadoDisplay').textContent = formatarMoeda(resultado.impostoOtimizado);
    document.getElementById('percentualOtimizadoDisplay').textContent = '(~' + resultado.percentualOtimizado + '% da renda)';
    document.getElementById('economiaMensalDisplay').textContent = formatarMoeda(resultado.economiaMensal) + ' por mês';
    document.getElementById('economiaAnualDisplay').textContent = formatarMoeda(resultado.economiaAnual) + ' por ano';
    
    // Mostrar box resultado
    const boxResultado = document.getElementById('boxResultado');
    boxResultado.classList.remove('hidden');
    boxResultado.classList.add('fade-in');
    
    // Scroll suave até resultado
    setTimeout(() => {
        boxResultado.scrollIntoView({ 
            behavior: 'smooth',
            block: 'nearest'
        });
    }, 100);
}

// Enviar lead (simulação - sem Formspree configurado)
function enviarLead(email, renda, regime, resultado) {
    console.log('Lead capturado:', {
        email: email,
        renda_mensal: renda,
        regime_atual: regime,
        economia_mensal: resultado.economiaMensal,
        economia_anual: resultado.economiaAnual,
        timestamp: new Date().toISOString()
    });
    
    // Em produção, descomentar e configurar Formspree:
    /*
    fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            email: email,
            renda_mensal: renda,
            regime_atual: regime,
            economia_mensal: resultado.economiaMensal,
            economia_anual: resultado.economiaAnual,
            timestamp: new Date().toISOString()
        })
    })
    .then(response => response.json())
    .then(data => console.log('Lead enviado com sucesso:', data))
    .catch(error => console.error('Erro ao enviar lead:', error));
    */
}

// Event listener do botão calcular
document.getElementById('btnCalcular').addEventListener('click', function() {
    // 1. Capturar valores
    const renda = parseInt(sliderRenda.value);
    const regimeSelecionado = document.querySelector('input[name="regime"]:checked');
    const regime = regimeSelecionado ? regimeSelecionado.value : null;
    const email = document.getElementById('inputEmail').value.trim();
    const emailError = document.getElementById('emailError');
    
    // 2. Validar inputs
    if (!regime) {
        alert('Por favor, selecione como você atua hoje.');
        return;
    }
    
    if (!email) {
        emailError.textContent = 'Por favor, insira seu email.';
        return;
    }
    
    if (!validarEmail(email)) {
        emailError.textContent = 'Por favor, insira um email válido.';
        return;
    }
    
    // Limpar erro
    emailError.textContent = '';
    
    // 3. Calcular economia
    const resultado = calcularEconomia(renda, regime);
    
    // 4. Enviar lead
    enviarLead(email, renda, regime, resultado);
    
    // 5. Exibir resultado
    exibirResultado(resultado);
    
    // 6. Track evento (Google Analytics - se configurado)
    if (typeof gtag !== 'undefined') {
        gtag('event', 'calculadora_completada', {
            'renda_mensal': renda,
            'regime_atual': regime,
            'economia_anual': resultado.economiaAnual
        });
    }
});

// Limpar erro de email ao digitar
document.getElementById('inputEmail').addEventListener('input', function() {
    document.getElementById('emailError').textContent = '';
});
