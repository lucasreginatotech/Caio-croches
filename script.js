// Variável global de produtos
// INTERAÇÕES E COMPONENTES DA LOJA
// Reúne os catálogos de cada marca e guarda o estado usado pelos componentes.
let produtos = [];

// FUNÇÃO PARA GERAR OS CARDS NA TELA (COM SWIPE, EFEITO DE ARRASTAR E BOLINHAS)
// MONTA A VITRINE
// Cria os cards, liga as galerias de fotos e prepara filtros e contadores.
function carregarProdutos() {
    produtos = [
        ...(typeof produtosBasicos !== 'undefined' ? produtosBasicos : []),
        ...(typeof produtosQuiksilver !== 'undefined' ? produtosQuiksilver : []),
        ...(typeof produtosLV !== 'undefined' ? produtosLV : []),
        ...(typeof produtosTimes !== 'undefined' ? produtosTimes : []),
        ...(typeof produtosNike !== 'undefined' ? produtosNike : []),
        ...(typeof produtosLacoste !== 'undefined' ? produtosLacoste : []),
        ...(typeof produtosRedBull !== 'undefined' ? produtosRedBull : []),
        ...(typeof produtosGucci !== 'undefined' ? produtosGucci : []),
        ...(typeof produtosGrau46 !== 'undefined' ? produtosGrau46 : []),
        ...(typeof produtosEcko !== 'undefined' ? produtosEcko : []),
        ...(typeof produtosTonyCountry !== 'undefined' ? produtosTonyCountry : []),
        ...(typeof produtosCyclone !== 'undefined' ? produtosCyclone : []),
        ...(typeof produtosOakley !== 'undefined' ? produtosOakley : [])
    ];

    criarModalDetalhes();
    const grid = document.getElementById('gridProdutos');
    if (!grid) return;
    grid.innerHTML = "";

    produtos.forEach((produto, index) => {
        const card = document.createElement('div');
        card.classList.add('bone-card');
        card.setAttribute('data-categoria', produto.categoria);
        card.setAttribute('data-nome', produto.nome.toLocaleLowerCase('pt-BR'));
        if (produto.negociar) card.dataset.negociar = 'true';

        let botoesTroca = '';
        let dotsHTML = '';
        
        if (produto.imagens && produto.imagens.length > 1) {
            botoesTroca = `
                <button class="btn-slide btn-prev" aria-label="Foto anterior" onclick="mudarFotoCard(event, this, -1)"><i class="fa-solid fa-arrow-left-long"></i></button>
                <button class="btn-slide btn-next" aria-label="Próxima foto" onclick="mudarFotoCard(event, this, 1)"><i class="fa-solid fa-arrow-right-long"></i></button>
            `;
            
            let dots = '';
            for (let i = 0; i < produto.imagens.length; i++) {
                dots += `<span class="dot ${i === 0 ? 'active' : ''}"></span>`;
            }
            dotsHTML = `<div class="dots-container">${dots}</div>`;
        }

        card.innerHTML = `
            <div class="imagem-container" data-index="0" data-imagens='${JSON.stringify(produto.imagens)}'>
                <img src="${produto.imagens[0]}" alt="${produto.nome}" class="produto-img" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500&auto=format&fit=crop&q=60'">
                ${botoesTroca}
                ${dotsHTML}
                ${produto.imagens.length > 1 ? `<span class="gallery-hint"><i class="fa-solid fa-arrows-left-right"></i> DESLIZE PARA VER</span>` : ''}
            </div>
            <div class="card-conteudo">
                <span class="card-categoria">${produto.categoria || 'coleção'}</span>
                <h3 class="bone-titulo">${produto.nome}</h3>
                <p class="bone-descricao">Crochê artesanal de alta qualidade.</p>
                <div class="preco-bloco ${produto.negociar ? 'preco-negociavel' : ''}">
                    <span class="preco">${produto.preco}${produto.precoDescricao ? ` <span class="preco-descricao">${produto.precoDescricao}</span>` : ''}</span>
                    ${produto.negociar ? '<span class="preco-regulagem negociacao-label">A negociar</span>' : produto.precoRegulagem ? `<span class="preco-regulagem">${produto.precoNome ? '' : 'ou '}<strong>${produto.precoRegulagem}</strong> ${produto.precoNome ? 'símbolo e regulagem' : 'com regulagem'}</span>` : ''}
                    ${produto.precoNome ? `<span class="preco-regulagem"><strong>${produto.precoNome}</strong> símbolo e nome</span>` : ''}
                </div>
                <span class="card-parcelamento"><i class="fa-regular fa-credit-card"></i> Parcele em até 10x sem juros</span>
                <span class="btn-whatsapp">Ver Detalhes 🔍</span>
            </div>
        `;

        card.onclick = () => abrirDetalhes(index);
        grid.appendChild(card);
        
        const imgContainer = card.querySelector('.imagem-container');
        adicionarEventosSwipe(imgContainer, (direcao) => {
            mudarFotoCardSwipe(card.querySelector('.imagem-container'), direcao);
        });
    });

    montarMenuLateral();
    atualizarContadorProdutos();
    inicializarCatalogoAvancado();
}

function atualizarContadorProdutos() {
    const contador = document.getElementById('contadorProdutos');
    if (!contador) return;
    const visiveis = [...document.querySelectorAll('.bone-card')].filter(card => !card.hidden && card.style.display !== 'none').length;
    contador.textContent = `${visiveis} ${visiveis === 1 ? 'modelo disponível' : 'modelos disponíveis'}`;
}

// MODAL DE PRODUTO
// Exibe as fotos, preços e opções para pedir detalhes pelo WhatsApp.
function criarModalDetalhes() {
    if (document.getElementById('modalDetalhes')) return;
    const modal = document.createElement('div');
    modal.id = 'modalDetalhes';
    modal.className = 'modal-detalhes';
    
    modal.innerHTML = `
        <div style="background: #1a1a1a; color: #fff; width: 100%; max-width: 500px; border-radius: 12px; padding: 25px; position: relative; box-shadow: 0 10px 30px rgba(0,0,0,0.5); font-family: 'Montserrat', sans-serif; max-height: 90vh; overflow-y: auto;">
            
            <button onclick="fecharModal()" style="position: absolute; top: 12px; right: 12px; background: #e74c3c; color: #fff; border: none; font-size: 22px; width: 45px; height: 45px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 10px rgba(0,0,0,0.5); z-index: 10; font-weight: bold;">✕</button>
            
            <div id="modalImgContainer" style="text-align: center; margin-bottom: 15px; position: relative; user-select: none;">
                <img id="modalImg" src="" style="width: 100%; max-height: 320px; object-fit: contain; border-radius: 8px; background: #111;" onerror="this.src='https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500&auto=format&fit=crop&q=60'">
                
                <div id="modalBotoesTroca" style="display:none;">
                    <button onclick="mudarFotoModal(-1)" style="position: absolute; top: 50%; left: 10px; transform: translateY(-50%); background: rgba(0,0,0,0.7); color: #fff; border: none; width: 38px; height: 38px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 16px; z-index: 10;">❮</button>
                    <button onclick="mudarFotoModal(1)" style="position: absolute; top: 50%; right: 10px; transform: translateY(-50%); background: rgba(0,0,0,0.7); color: #fff; border: none; width: 38px; height: 38px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 16px; z-index: 10;">❯</button>
                </div>

                <div id="modalDotsContainer" class="dots-container" style="bottom: 10px;"></div>
            </div>

            <h2 id="modalTitulo" style="font-size: 20px; margin-bottom: 10px; font-weight: 700;"></h2>
            <p style="color: #aaa; font-size: 14px; margin-bottom: 15px;">Crochê artesanal de alta qualidade, feito sob encomenda.</p>
            
            <div class="modal-precos">
                <div style="font-size: 24px; font-weight: 700; color: #25d366;" id="modalPreco"></div>
                <div id="modalPrecoRegulagem"></div>
            </div>
            <p class="modal-parcelamento"><i class="fa-regular fa-credit-card"></i> Parcele em até 10x sem juros</p>

            <a id="modalBtnZap" href="" target="_blank" style="display: block; width: 100%; background: #25d366; color: #fff; text-align: center; padding: 14px; border-radius: 8px; font-weight: bold; text-decoration: none; font-size: 16px;">
                Pedir no WhatsApp ⚡
            </a>
        </div>
    `;
    document.body.appendChild(modal);

    const modalContainer = document.getElementById('modalImgContainer');
    adicionarEventosSwipe(modalContainer, (direcao) => {
        mudarFotoModal(direcao);
    });
}

let produtoAtualModal = null;
let fotoIndexModal = 0;

// Abre o produto selecionado e preenche o conteúdo do modal.
function abrirDetalhes(indexOriginal) {
    const produto = produtos[indexOriginal];
    if (!produto) return;
    produtoAtualModal = produto;
    fotoIndexModal = 0;
    atualizarConteudoModal();
    document.getElementById('modalDetalhes').style.display = 'flex';
    document.body.classList.add('modal-aberto');
}

function fecharModal() {
    document.getElementById('modalDetalhes').style.display = 'none';
    document.body.classList.remove('modal-aberto');
}

function mudarFotoModal(direcao) {
    if (!produtoAtualModal || !produtoAtualModal.imagens) return;
    fotoIndexModal += direcao;
    if (fotoIndexModal >= produtoAtualModal.imagens.length) fotoIndexModal = 0;
    if (fotoIndexModal < 0) fotoIndexModal = produtoAtualModal.imagens.length - 1;
    
    document.getElementById('modalImg').src = produtoAtualModal.imagens[fotoIndexModal];
    atualizarModalDots();
}

function atualizarModalDots() {
    const dotsContainer = document.getElementById('modalDotsContainer');
    if (!dotsContainer || !produtoAtualModal) return;

    if (produtoAtualModal.imagens.length > 1) {
        let dots = '';
        for (let i = 0; i < produtoAtualModal.imagens.length; i++) {
            dots += `<span class="dot ${i === fotoIndexModal ? 'active' : ''}"></span>`;
        }
        dotsContainer.innerHTML = dots;
        dotsContainer.style.display = 'flex';
    } else {
        dotsContainer.innerHTML = '';
        dotsContainer.style.display = 'none';
    }
}

function atualizarConteudoModal() {
    if (!produtoAtualModal) return;
    document.getElementById('modalImg').src = produtoAtualModal.imagens[0];
    document.getElementById('modalTitulo').innerText = produtoAtualModal.nome;
    document.getElementById('modalPreco').textContent = `${produtoAtualModal.preco}${produtoAtualModal.precoDescricao ? ` ${produtoAtualModal.precoDescricao}` : ''}`;
    const precoRegulagem = document.getElementById('modalPrecoRegulagem');
    precoRegulagem.textContent = produtoAtualModal.negociar
        ? 'A negociar pelo WhatsApp'
        : produtoAtualModal.precoNome
            ? `${produtoAtualModal.precoRegulagem} símbolo e regulagem\n${produtoAtualModal.precoNome} símbolo e nome`
        : produtoAtualModal.precoRegulagem
            ? `ou ${produtoAtualModal.precoRegulagem} com regulagem`
            : '';
    precoRegulagem.hidden = !produtoAtualModal.negociar && !produtoAtualModal.precoRegulagem;
    
    const btnZap = document.getElementById('modalBtnZap');
    btnZap.textContent = produtoAtualModal.negociar ? 'Negociar pelo WhatsApp' : 'Pedir no WhatsApp ⚡';
    const mensagemWhatsapp = produtoAtualModal.negociar
        ? `Salve Caio! Quero negociar o valor do ${produtoAtualModal.nome}.`
        : `${produtoAtualModal.whatsapp}${produtoAtualModal.precoNome ? ` Opções: ${produtoAtualModal.preco} ${produtoAtualModal.precoDescricao}; ${produtoAtualModal.precoRegulagem} símbolo e regulagem; ${produtoAtualModal.precoNome} símbolo e nome.` : produtoAtualModal.precoRegulagem ? ` Opções: ${produtoAtualModal.preco} ou ${produtoAtualModal.precoRegulagem} com regulagem.` : ''}`;
    btnZap.href = `https://wa.me/5511948975863?text=${encodeURIComponent(mensagemWhatsapp)}`;

    const divTroca = document.getElementById('modalBotoesTroca');
    if (produtoAtualModal.imagens.length > 1) {
        divTroca.style.display = 'block';
    } else {
        divTroca.style.display = 'none';
    }

    atualizarModalDots();
}

// GALERIA DOS CARDS
// Setas e gestos laterais permitem trocar as fotos de cada boné.
function mudarFotoCard(event, botao, direcao) {
    event.stopPropagation();
    event.preventDefault();
    const container = botao.closest('.imagem-container');
    mudarFotoCardSwipe(container, direcao);
}

function mudarFotoCardSwipe(container, direcao) {
    if (!container) return;
    const imagens = JSON.parse(container.getAttribute('data-imagens'));
    let indexAtual = parseInt(container.getAttribute('data-index')) || 0;

    indexAtual += direcao;
    if (indexAtual >= imagens.length) indexAtual = 0;
    if (indexAtual < 0) indexAtual = imagens.length - 1;

    atualizarFotoContainer(container, indexAtual, imagens);
}

function atualizarFotoContainer(container, indexAtual, imagens) {
    container.setAttribute('data-index', indexAtual);
    const img = container.querySelector('.produto-img');
    img.src = imagens[indexAtual];

    const dots = container.querySelectorAll('.dot');
    dots.forEach((dot, idx) => {
        if (idx === indexAtual) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function adicionarEventosSwipe(container, callback) {
    let touchStartX = 0;
    let touchCurrentX = 0;
    let isDragging = false;

    container.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        isDragging = true;
    }, { passive: true });

    container.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        touchCurrentX = e.changedTouches[0].screenX;
        const diff = touchCurrentX - touchStartX;
        
        const img = container.querySelector('.produto-img') || container.querySelector('img') || container.querySelector('#modalImg') || container.querySelector('#modalFamosoImg');
        
        if (img) {
            img.style.transition = 'none';
            img.style.transform = `translateX(${diff * 0.5}px)`;
            img.style.opacity = Math.max(0.6, 1 - Math.abs(diff) / 500);
        }
    }, { passive: true });

    container.addEventListener('touchend', (e) => {
        if (!isDragging) return;
        isDragging = false;
        
        const touchEndX = e.changedTouches[0].screenX;
        const diff = touchEndX - touchStartX;
        
        const img = container.querySelector('.produto-img') || container.querySelector('img') || container.querySelector('#modalImg') || container.querySelector('#modalFamosoImg');

        if (img) {
            img.style.transition = 'transform 0.3s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.3s ease';
            img.style.transform = 'translateX(0)';
            img.style.opacity = '1';
        }

        if (Math.abs(diff) > 45) {
            if (diff < 0) {
                callback(1);
            } else {
                callback(-1);
            }
        }
    }, { passive: true });
}

// MENU LATERAL E CATEGORIAS
// Abre/fecha filtros e monta as categorias com a quantidade de produtos.
function toggleMenuLateral() {
    const aba = document.getElementById('abaLateral');
    const overlay = document.getElementById('overlayMenu');
    aba.classList.toggle('ativa');
    overlay.classList.toggle('ativo');
}

function montarMenuLateral() {
    const container = document.getElementById('listaFiltrosLateral');
    if (!container) return;

    const categorias = [
        { id: 'todos', nome: 'Todos os Modelos' },
        { id: 'basicos', nome: 'Básicos Lisos' },
        { id: 'quiksilver', nome: 'Quiksilver' },
        { id: 'lv', nome: 'Louis Vuitton' },
        { id: 'times', nome: 'Times' },
        { id: 'nike', nome: 'Nike' },
        { id: 'lacoste', nome: 'Lacoste' },
        { id: 'oakley', nome: 'Oakley' },
        { id: 'redbull', nome: 'Red Bull' },
        { id: 'gucci', nome: 'Gucci' },
        { id: 'grau46', nome: 'Grau 46' },
        { id: 'ecko', nome: 'Ecko' },
        { id: 'tonycountry', nome: 'Tony Country' },
        { id: 'cyclone', nome: 'Cyclone' }
    ];

    container.innerHTML = "";

    categorias.forEach(cat => {
        let quantidade = 0;
        if (cat.id === 'todos') {
            quantidade = produtos.length;
        } else {
            quantidade = produtos.filter(p => p.categoria === cat.id).length;
        }

        const btn = document.createElement('div');
        btn.className = `item-filtro-lateral ${cat.id === 'todos' ? 'ativo' : ''}`;
        btn.dataset.categoriaFiltro = cat.id;
        btn.innerHTML = `
            <span>${cat.nome}</span>
            <span class="badge-qtd">${quantidade}</span>
        `;
        
        btn.onclick = () => {
            filtrarCategoria(cat.id);
            document.querySelectorAll('.item-filtro-lateral').forEach(b => b.classList.remove('ativo'));
            btn.classList.add('ativo');
            toggleMenuLateral();
        };

        container.appendChild(btn);
    });
}

// Inicializa a vitrine quando a página termina de carregar.
window.onload = carregarProdutos;

// CARROSSEL E MODAL DE REFERÊNCIAS
// Controla a faixa horizontal e as fotos ampliadas de artistas.
function rolarFamosos(direcao) {
    const container = document.getElementById('famososScroll');
    if (container) {
        container.scrollBy({ left: direcao * 180, behavior: 'smooth' });
    }
}

const listaFamosos = [
    { img: 'imagens/famosos/buzeira.jpg', nome: 'Buzeira' },
    { img: 'imagens/famosos/buzeira2.jpg', nome: 'Buzeira' },
    { img: 'imagens/famosos/buzeira3.jpg', nome: 'Buzeira' },
    { img: 'imagens/famosos/hariel.jpg', nome: 'MC Hariel' },
    { img: 'imagens/famosos/hariel1.jpg', nome: 'MC Hariel' },
    { img: 'imagens/famosos/hariel2.jpg', nome: 'MC Hariel' },
    { img: 'imagens/famosos/hariel3.jpg', nome: 'MC Hariel' },
    { img: 'imagens/famosos/hariel4.jpg', nome: 'MC Hariel' },
    { img: 'imagens/famosos/salvador.jpg', nome: 'Salvador da Rima' },
    { img: 'imagens/famosos/salvador1.jpg', nome: 'Salvador da Rima' },
    { img: 'imagens/famosos/salvador2.jpg', nome: 'Salvador da Rima' },
    { img: 'imagens/famosos/salvador3.jpg', nome: 'Salvador da Rima' },
    { img: 'imagens/famosos/Brunotatuape1.jpg', nome: 'Bruno Tatuapé' },
    { img: 'imagens/famosos/brunotatuape2.jpg', nome: 'Bruno Tatuapé' },
    { img: 'imagens/famosos/mckauan.jpg', nome: 'MC Kauan' },
    { img: 'imagens/famosos/crysdias.jpg', nome: 'Crys Dias' },
    { img: 'imagens/famosos/mccebezinho.jpg', nome: 'MC Cebebinho' }
];

// Posição atual da foto aberta no modal de referências.
let indexFamosoModalAtual = 0;

function criarModalFamosoContainer() {
    if (document.getElementById('modalFamoso')) return;
    const modal = document.createElement('div');
    modal.id = 'modalFamoso';
    modal.style.cssText = 'display:none; position:fixed; z-index:10000; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.9); justify-content:center; align-items:center; padding: 20px;';
    
    modal.innerHTML = `
        <div style="background: #141414; color: #fff; width: 100%; max-width: 420px; border-radius: 12px; padding: 20px; position: relative; text-align: center; border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 10px 30px rgba(0,0,0,0.8);">
            <button onclick="fecharModalFamoso()" style="position: absolute; top: 12px; right: 12px; background: #e74c3c; color: #fff; border: none; font-size: 20px; width: 40px; height: 40px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-weight: bold; box-shadow: 0 4px 10px rgba(0,0,0,0.5); z-index: 20;">✕</button>
            
            <div id="modalFamosoSwipeContainer" style="position: relative; margin-bottom: 15px; user-select: none;">
                <img id="modalFamosoImg" src="" style="width: 100%; max-height: 400px; object-fit: contain; border-radius: 8px; background: #000; border: 1px solid #00ff66;">
                
                <button onclick="mudarFotoFamosoModal(-1)" style="position: absolute; top: 50%; left: 10px; transform: translateY(-50%); background: rgba(0,0,0,0.7); color: #fff; border: none; width: 38px; height: 38px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 16px; z-index: 10; transition: 0.2s;">❮</button>
                <button onclick="mudarFotoFamosoModal(1)" style="position: absolute; top: 50%; right: 10px; transform: translateY(-50%); background: rgba(0,0,0,0.7); color: #fff; border: none; width: 38px; height: 38px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 16px; z-index: 10; transition: 0.2s;">❯</button>
            </div>
            
            <h3 id="modalFamosoTitulo" style="font-size: 1.2rem; color: #00ff66; text-transform: uppercase; font-weight: 800;"></h3>
            <p style="font-size: 0.75rem; color: #aaa; margin-top: 5px;">Usando Caio Crochê na quebrada 🧢</p>
        </div>
    `;
    document.body.appendChild(modal);

    const famosoSwipeDiv = document.getElementById('modalFamosoSwipeContainer');
    adicionarEventosSwipe(famosoSwipeDiv, (direcao) => {
        mudarFotoFamosoModal(direcao);
    });
}

function abrirModalFamoso(index) {
    criarModalFamosoContainer();
    indexFamosoModalAtual = index;
    atualizarConteudoModalFamoso();
    document.getElementById('modalFamoso').style.display = 'flex';
}

function mudarFotoFamosoModal(direcao) {
    indexFamosoModalAtual += direcao;
    if (indexFamosoModalAtual >= listaFamosos.length) indexFamosoModalAtual = 0;
    if (indexFamosoModalAtual < 0) indexFamosoModalAtual = listaFamosos.length - 1;
    atualizarConteudoModalFamoso();
}

function atualizarConteudoModalFamoso() {
    const item = listaFamosos[indexFamosoModalAtual];
    if (!item) return;
    document.getElementById('modalFamosoImg').src = item.img;
    document.getElementById('modalFamosoTitulo').innerText = item.nome;
}

function fecharModalFamoso() {
    const modal = document.getElementById('modalFamoso');
    if (modal) modal.style.display = 'none';
}
