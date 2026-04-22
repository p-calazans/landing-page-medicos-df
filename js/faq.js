// ==========================================
// FAQ ACCORDION
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // Verificar se já está ativo
            const isActive = item.classList.contains('active');
            
            // Fechar todos os itens
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });
            
            // Se não estava ativo, abrir este item
            if (!isActive) {
                item.classList.add('active');
            }
            
            // Track evento (Google Analytics - se configurado)
            if (typeof gtag !== 'undefined' && !isActive) {
                gtag('event', 'faq_aberto', {
                    'pergunta': question.textContent.trim()
                });
            }
        });
    });
});
