document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('serviceModal');
    const cards = document.querySelectorAll('.scroll-card');
    const closeButtons = document.querySelectorAll('[data-close-modal]');

    // Elementos do Modal
    const modalTitle = document.getElementById('modalTitle');
    const modalIcon = document.getElementById('modalIcon');
    const modalDescription = document.getElementById('modalDescription');

    // Função para abrir o modal
    function openModal() {
        modal.classList.add('open');
    }

    // Função para fechar o modal
    function closeModal() {
        modal.classList.remove('open');
    }

    // Event listener para abrir o modal ao clicar no card
    cards.forEach(card => {
        card.addEventListener('click', function() {
            // 1. Extrai as informações dos atributos 'data-' do card
            const iconClass = card.getAttribute('data-icon');
            const title = card.getAttribute('data-title');
            const description = card.getAttribute('data-description');

            // 2. Atualiza o conteúdo do modal
            modalTitle.textContent = title;
            modalDescription.textContent = description;
            
            // 3. Atualiza o ícone
            modalIcon.className = 'bi ' + iconClass; // Remove a classe antiga e adiciona a nova

            // 4. Abre o modal
            openModal();
        });
    });

    // Event listener para fechar o modal ao clicar nos botões de fechar
    closeButtons.forEach(button => {
        button.addEventListener('click', closeModal);
    });

    // Event listener para fechar o modal ao clicar fora dele
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Event listener para fechar o modal ao apertar a tecla ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.classList.contains('open')) {
            closeModal();
        }
    });
});
// Otimização e correção para o seu script.js

document.addEventListener('DOMContentLoaded', function() {

    // 1. Script para fechar o Offcanvas (Menu Hamburguer) após clicar em um link
    var offcanvasElement = document.getElementById('offcanvasMenu');
    
    // Otimização: A instância do Offcanvas só existirá *após* o usuário clicar no botão de abrir.
    // Buscamos os links do menu que devem fechar o offcanvas ao serem clicados.
    var offcanvasLinks = document.querySelectorAll('.offcanvas-body a[data-bs-dismiss="offcanvas"]');
    
    // Adiciona um evento de clique a cada link do Offcanvas
    offcanvasLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            // Obtém a instância do Offcanvas no momento do clique (agora ela deve existir)
            var offcanvasInstance = bootstrap.Offcanvas.getInstance(offcanvasElement);
            
            if (offcanvasInstance) {
                // Oculta o offcanvas se a instância for encontrada
                offcanvasInstance.hide();
            }
        });
    });


    // 2. Script para popular dinamicamente o Modal de Serviços
    var serviceModal = document.getElementById('serviceModal');
    
    // Adiciona o listener para o evento 'show.bs.modal'
    serviceModal.addEventListener('show.bs.modal', function (event) {
        // Botão que disparou o modal
        var button = event.relatedTarget;
        
        // Extrai as informações dos atributos data-* do botão (card de serviço)
        var title = button.getAttribute('data-title');
        var description = button.getAttribute('data-description');
        var iconClass = button.getAttribute('data-icon');

        // Pega os elementos do modal
        var modalTitle = serviceModal.querySelector('.modal-title');
        var modalDescription = serviceModal.querySelector('#modalDescription');
        var modalIcon = serviceModal.querySelector('#modalIcon');

        // Atualiza o conteúdo do modal
        modalTitle.textContent = title;
        modalDescription.textContent = description;
        
        // Limpa todas as classes 'bi-' do ícone e adiciona a nova
        modalIcon.className = 'bi'; // Reseta para garantir que apenas 'bi' esteja lá
        modalIcon.classList.add(iconClass);
    });
});