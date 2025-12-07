const artesaosData = [
  // CERÂMICA
  {
    id: 1,
    nome: "Oleiro João Silva",
    categoria: "ceramica",
    imagem: 'https://unsplash.com/pt-br/fotografias/pessoa-que-segura-a-panela-de-barro-branca-y3W0CzO063w',
    localizacao: "Florianópolis, SC",
    avaliacao: 4.8,
    quantidadeAvaliacoes: 124,
    descricao: "Ceramista tradicional com 20 anos de experiência.",
    contato: "(48) 99999-0000",
    email: "joao.oleiro@artesanatosc.com.br",
    instagram: "@oleirojoaosc",
    oficios: ["Cerâmica", "Torno", "Queima a lenha"],
    endereco: "Rua das Olarias, 123 - Lagoa da Conceição",
    atendimento: "Segunda a sexta, 9h-18h",
    destaque: true
  },
  {
    id: 2,
    nome: "Ateliê Argila Viva",
    categoria: "ceramica",
    imagem: "https://unsplash.com/pt-br/fotografias/pessoa-que-segura-a-panela-de-barro-branca-y3W0CzO063w",
    localizacao: "Blumenau, SC",
    avaliacao: 4.7,
    quantidadeAvaliacoes: 85,
    descricao: "Ateliê familiar especializado em cerâmica utilitária.",
    contato: "(47) 98888-1111",
    email: "argilaviva@artesanatosc.com.br",
    instagram: "@argilavivasc",
    oficios: ["Cerâmica", "Utilitários", "Design"],
    endereco: "Rua dos Oleiros, 456 - Centro",
    atendimento: "Terça a sábado, 10h-18h",
    destaque: true
  },

  // TÊXTIL
  {
    id: 3,
    nome: "Tecelã Ana Müller",
    categoria: "textil",
    imagem: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    localizacao: "Pomerode, SC",
    avaliacao: 4.9,
    quantidadeAvaliacoes: 203,
    descricao: "Tecelã tradicional com tear manual de pedal.",
    contato: "(47) 97777-2222",
    email: "ana.tecelagem@artesanatosc.com.br",
    instagram: "@tecelaganapomerode",
    oficios: ["Tecelagem", "Tear manual", "Lã natural"],
    endereco: "Rua dos Tecelões, 101 - Centro",
    atendimento: "Quarta a domingo, 11h-19h",
    destaque: true
  },
  {
    id: 4,
    nome: "Maria Bordadeira",
    categoria: "textil",
    imagem: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    localizacao: "Blumenau, SC",
    avaliacao: 5.0,
    quantidadeAvaliacoes: 89,
    descricao: "Bordadeira tradicional com técnicas herdadas.",
    contato: "(47) 96666-3333",
    email: "maria.bordados@artesanatosc.com.br",
    instagram: "@mariabordadeira",
    oficios: ["Bordado", "Rendendê", "Ponto cruz"],
    endereco: "Rua das Flores, 456 - Centro",
    atendimento: "Terça a sábado, 10h-17h",
    destaque: true
  },

  // MADEIRA
  {
    id: 5,
    nome: "Marceneiro Carlos",
    categoria: "madeira",
    imagem: "https://images.unsplash.com/photo-1588849176577-6fdda6b8d635?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    localizacao: "Joinville, SC",
    avaliacao: 4.5,
    quantidadeAvaliacoes: 67,
    descricao: "Marceneiro artesanal especializado em móveis.",
    contato: "(47) 95555-4444",
    email: "carlos.marcenaria@artesanatosc.com.br",
    instagram: "@marceneirocarlos",
    oficios: ["Marcenaria", "Móveis sob medida", "Madeira reaproveitada"],
    endereco: "Rua das Madeiras, 789 - América",
    atendimento: "Segunda a sexta, 8h-18h",
    destaque: true
  },
  {
    id: 6,
    nome: "Entalhador Antônio",
    categoria: "madeira",
    imagem: "https://images.unsplash.com/photo-1608506879124-81c1d0b58c2a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    localizacao: "Lages, SC",
    avaliacao: 4.9,
    quantidadeAvaliacoes: 45,
    descricao: "Entalhador especializado em esculturas em madeira.",
    contato: "(49) 94444-5555",
    email: "antonio.entalhe@artesanatosc.com.br",
    instagram: "@entalhadorantonio",
    oficios: ["Entalhe", "Escultura", "Madeira nobre"],
    endereco: "Rua das Araucárias, 321 - Centro",
    atendimento: "Segunda a sexta, 9h-17h",
    destaque: true
  },

  // OUTROS OFÍCIOS
  {
    id: 7,
    nome: "Joalheira Clara Santos",
    categoria: "outros",
    imagem: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    localizacao: "Florianópolis, SC",
    avaliacao: 4.7,
    quantidadeAvaliacoes: 142,
    descricao: "Joalheira artesanal especializada em prata.",
    contato: "(48) 93333-6666",
    email: "clara.joias@artesanatosc.com.br",
    instagram: "@joalheiraclara",
    oficios: ["Joalheria", "Ourivesaria", "Prata"],
    endereco: "Rua das Conchas, 202 - Ribeirão da Ilha",
    atendimento: "Todos os dias, 9h-20h",
    destaque: true
  },
  {
    id: 8,
    nome: "Cesteiro Pedro Almeida",
    categoria: "outros",
    imagem: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    localizacao: "Itajaí, SC",
    avaliacao: 4.6,
    quantidadeAvaliacoes: 78,
    descricao: "Cesteiro tradicional especializado em cestaria.",
    contato: "(47) 92222-7777",
    email: "pedro.cestas@artesanatosc.com.br",
    instagram: "@cesteiropedro",
    oficios: ["Cestaria", "Trançado", "Fibras naturais"],
    endereco: "Rua das Palmeiras, 303 - Centro",
    atendimento: "Segunda a sábado, 8h-17h",
    destaque: false
  },
  {
    id: 9,
    nome: "Rendeira Isabela",
    categoria: "textil",
    imagem: "https://images.unsplash.com/photo-1511988618320-0a4b4ab0e8e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    localizacao: "Florianópolis, SC",
    avaliacao: 4.9,
    quantidadeAvaliacoes: 156,
    descricao: "Rendeira de bilro tradicional da Ilha de Santa Catarina.",
    contato: "(48) 91111-8888",
    email: "isabela.rendeira@artesanatosc.com.br",
    instagram: "@rendasdailha",
    oficios: ["Rendas de bilro", "Têxtil tradicional", "Artesanato açoriano"],
    endereco: "Rua das Rendeiras, 505 - Centro",
    atendimento: "Segunda a sexta, 9h-17h",
    destaque: true
  },
  {
    id: 10,
    nome: "Vidreiro Marcos",
    categoria: "outros",
    imagem: "https://images.unsplash.com/photo-1575505586569-646b2ca898fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    localizacao: "Blumenau, SC",
    avaliacao: 4.8,
    quantidadeAvaliacoes: 63,
    descricao: "Vidreiro artesanal especializado em vidro soprado.",
    contato: "(47) 90000-9999",
    email: "marcos.vidro@artesanatosc.com.br",
    instagram: "@vidreiromarcos",
    oficios: ["Vidro soprado", "Arte em vidro", "Decoração"],
    endereco: "Rua do Vidro, 606 - Centro",
    atendimento: "Terça a sábado, 10h-19h",
    destaque: false
  }
];

// FUNÇÃO PRINCIPAL PARA RENDERIZAR CARDS
function renderizarCards(artesaos, containerId) {
  const container = document.getElementById(containerId);
  
  if (!container) {
    console.log(`Container #${containerId} não encontrado na página`);
    return;
  }
  
  console.log(`Renderizando ${artesaos.length} artesãos em #${containerId}`);
  
  // Limpar container
  container.innerHTML = '';
  
  // Se não houver artesãos
  if (artesaos.length === 0) {
    container.innerHTML = `
      <div class="col-12">
        <div class="alert alert-info text-center">
          <i class="bi bi-search"></i>
          <h5>Nenhum artesão encontrado</h5>
          <p>Tente buscar por outra palavra-chave</p>
        </div>
      </div>
    `;
    return;
  }
  
  // Criar cards para cada artesão
  artesaos.forEach(artesao => {
    const col = document.createElement('div');
    col.className = 'col';
    
    col.innerHTML = `
      <div class="card card-artesao h-100" onclick="mostrarDetalhes(${artesao.id})">
        <div class="card-img-container">
          <img src="${artesao.imagem}" alt="${artesao.nome}" loading="lazy" 
               onerror="this.src='https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'">
        </div>
        <div class="card-body">
          <h5 class="card-title">
            ${artesao.nome} 
            ${artesao.destaque ? '<span class="badge bg-warning float-end"><i class="bi bi-star"></i> Destaque</span>' : ''}
          </h5>
          <p class="card-text">
            <i class="bi bi-geo-alt"></i> ${artesao.localizacao}
          </p>
          <p class="card-text">
            ${artesao.avaliacao} <i class="bi bi-star-fill text-warning"></i> 
            <small class="text-muted">(${artesao.quantidadeAvaliacoes} avaliações)</small>
          </p>
          <div class="mb-2">
            ${artesao.oficios.map(oficio => 
              `<span class="badge bg-success badge-oficio me-1 mb-1">${oficio}</span>`
            ).join('')}
          </div>
          <p class="card-text text-truncate">
            <small>${artesao.descricao.substring(0, 80)}...</small>
          </p>
        </div>
      </div>
    `;
    
    container.appendChild(col);
  });
}

// FUNÇÃO PARA MOSTRAR DETALHES 
function mostrarDetalhes(id) {
  const artesao = artesaosData.find(a => a.id === id);
  
  if (!artesao) {
    alert('Artesão não encontrado!');
    return;
  }
  
  // Remover modal anterior se existir
  const modalAntigo = document.getElementById('modalDetalhes');
  if (modalAntigo) {
    modalAntigo.remove();
  }
  
  const modalHTML = `
    <div class="modal fade" id="modalDetalhes" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-lg modal-dialog-centered">
        <div class="modal-content" style="background-color: var(--cor-preto-claro); color: var(--cor-texto); border: 1px solid var(--cor-azul);">
          <div class="modal-header" style="border-bottom: 1px solid var(--cor-azul);">
            <h5 class="modal-title text-primary">
              <i class="bi bi-person-circle"></i> ${artesao.nome}
            </h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="row g-4">
              <div class="col-md-5 text-center">
                <img src="${artesao.imagem}" class="img-fluid rounded shadow" alt="${artesao.nome}" style="max-height: 250px; object-fit: cover;">
                <div class="mt-3">
                  <p class="text-muted"><i class="bi bi-geo-alt"></i> ${artesao.localizacao}</p>
                  <div class="mb-3">
                    <span class="display-6 text-warning">${artesao.avaliacao}</span>
                    <i class="bi bi-star-fill text-warning fs-4"></i>
                    <small class="text-muted">(${artesao.quantidadeAvaliacoes} avaliações)</small>
                  </div>
                </div>
              </div>
              
              <div class="col-md-7">
                <div class="mb-4">
                  <h6 class="text-primary"><i class="bi bi-info-circle"></i> Sobre</h6>
                  <p>${artesao.descricao}</p>
                </div>
                
                <div class="row mb-4">
                  <div class="col-md-6">
                    <h6 class="text-primary"><i class="bi bi-briefcase"></i> Ofícios</h6>
                    <div>
                      ${artesao.oficios.map(oficio => 
                        `<span class="badge bg-success me-1 mb-1">${oficio}</span>`
                      ).join('')}
                    </div>
                  </div>
                  <div class="col-md-6">
                    <h6 class="text-primary"><i class="bi bi-geo-alt"></i> Localização</h6>
                    <p>${artesao.endereco}</p>
                    <p><small><strong>Horário:</strong> ${artesao.atendimento}</small></p>
                  </div>
                </div>
                
                <div class="mb-4">
                  <h6 class="text-primary"><i class="bi bi-telephone"></i> Contato</h6>
                  <p><i class="bi bi-phone"></i> <strong>Telefone:</strong> ${artesao.contato}</p>
                  <p><i class="bi bi-envelope"></i> <strong>Email:</strong> ${artesao.email}</p>
                  ${artesao.instagram ? 
                    `<p><i class="bi bi-instagram"></i> <strong>Instagram:</strong> ${artesao.instagram}</p>` : ''}
                </div>
                
                <div class="d-grid gap-2 d-md-flex">
                  <button class="btn btn-success flex-fill" onclick="window.location.href='tel:${artesao.contato}'">
                    <i class="bi bi-telephone"></i> Ligar
                  </button>
                  <button class="btn btn-primary flex-fill" onclick="window.location.href='https://wa.me/55${artesao.contato.replace(/\D/g, '')}'">
                    <i class="bi bi-whatsapp"></i> WhatsApp
                  </button>
                  ${artesao.instagram ? 
                    `<button class="btn btn-instagram flex-fill" style="background: linear-gradient(45deg, #405de6, #5851db, #833ab4, #c13584, #e1306c, #fd1d1d); color: white;" 
                            onclick="window.open('https://instagram.com/${artesao.instagram.replace('@', '')}', '_blank')">
                      <i class="bi bi-instagram"></i> Instagram
                    </button>` : ''}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  
  // Adicionar novo modal ao body
  document.body.insertAdjacentHTML('beforeend', modalHTML);
  
  // Mostrar modal
  const modal = new bootstrap.Modal(document.getElementById('modalDetalhes'));
  modal.show();
}

// FUNÇÕES PARA PÁGINAS ESPECÍFICAS

// Carregar todos os artesãos
function carregarTodosArtesaos() {
  renderizarCards(artesaosData, 'tela-home');
  console.log('Carregados todos os artesãos no index.html');
}

// Carregar apenas cerâmica
function carregarCeramica() {
  const ceramica = artesaosData.filter(a => a.categoria === 'ceramica');
  renderizarCards(ceramica, 'cards-ceramica');
  console.log('Carregados artesãos de cerâmica:', ceramica.length);
}

// Carregar apenas têxtil
function carregarTextil() {
  const textil = artesaosData.filter(a => a.categoria === 'textil');
  renderizarCards(textil, 'cards-textil');
  console.log('Carregados artesãos de têxtil:', textil.length);
}

// Carregar apenas madeira
function carregarMadeira() {
  const madeira = artesaosData.filter(a => a.categoria === 'madeira');
  renderizarCards(madeira, 'cards-madeira');
  console.log('Carregados artesãos de madeira:', madeira.length);
}

// Carregar apenas outros ofícios
function carregarOutros() {
  const outros = artesaosData.filter(a => a.categoria === 'outros');
  renderizarCards(outros, 'cards-outros');
  console.log('Carregados artesãos de outros ofícios:', outros.length);
}

// FUNÇÃO DE BUSCA 
function buscarArtesaos(termo) {
  if (!termo || termo.trim() === '') {
    carregarTodosArtesaos();
    return;
  }
  
  const termoLower = termo.toLowerCase();
  const resultados = artesaosData.filter(artesao => 
    artesao.nome.toLowerCase().includes(termoLower) ||
    artesao.localizacao.toLowerCase().includes(termoLower) ||
    artesao.oficios.some(oficio => oficio.toLowerCase().includes(termoLower)) ||
    artesao.descricao.toLowerCase().includes(termoLower)
  );
  
  renderizarCards(resultados, 'tela-home');
}

// Função de filtro para busca em tempo real
function filtrarArtesanos(termo) {
  buscarArtesaos(termo);
}

// INICIALIZAÇÃO 
function inicializarPagina() {
  console.log('Inicializando página...');
  
  // Verificar qual página estamos e carregar os dados apropriados
  if (document.getElementById('tela-home')) {
    console.log('Página: index.html');
    carregarTodosArtesaos();
    
    // Configurar busca
    const buscaInput = document.getElementById('buscaInput');
    const btnBusca = document.querySelector('.btn-success');
    
    if (buscaInput && btnBusca) {
      btnBusca.onclick = () => buscarArtesaos(buscaInput.value);
      buscaInput.onkeypress = (e) => {
        if (e.key === 'Enter') buscarArtesaos(buscaInput.value);
      };
    }
  }
  
  if (document.getElementById('cards-ceramica')) {
    console.log('Página: ceramica.html');
    carregarCeramica();
  }
  
  if (document.getElementById('cards-textil')) {
    console.log('Página: textil.html');
    carregarTextil();
  }
  
  if (document.getElementById('cards-madeira')) {
    console.log('Página: madeira.html');
    carregarMadeira();
  }
  
  if (document.getElementById('cards-outros')) {
    console.log('Página: outros.html');
    carregarOutros();
  }
  
  // Configurar PWA
  if ('serviceWorker' in navigator) {  
    navigator.serviceWorker.register("./service-worker.js");
  }
  
  var pedidoInstalacao;
  window.addEventListener('beforeinstallprompt', function(installPrompt) {
    if(installPrompt){
      const installButton = document.getElementById("installAppBt");
      if (installButton) {
        installButton.classList.remove('collapse');
      }
      pedidoInstalacao = installPrompt;
    }
  });
  
  window.installApp = function() {
    if(pedidoInstalacao) {
      pedidoInstalacao.prompt();
      pedidoInstalacao.userChoice.then(choice => {
        if(choice.outcome === 'accepted') {
          console.log('Usuário instalou o PWA');
        }
        pedidoInstalacao = null;
      });
    }
  };
}

// EXECUTAR QUANDO O DOM ESTIVER PRONTO
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', inicializarPagina);
} else {
  inicializarPagina();
}