// LISTA DE PRODUTOS - QUIKSILVER
// Cada objeto representa um modelo; imagens guarda as fotos e categoria liga o item aos filtros.
// precoRegulagem e negociar são opcionais e controlam a exibição do preço no catálogo.
const produtosQuiksilver = [
    {
        nome: "Boné Quiksilver Letreiro Azul",
        categoria: "quiksilver",
        preco: "R$ 380,00",
        imagens: [
            "imagens/nike/quik letreiro 1.jpeg",
            "imagens/nike/quik letreiro 2.jpeg",
            "imagens/nike/quik letreiro 3.jpeg"
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver Letreiro Azul."
    },
    {
        nome: "Boné Quiksilver Preto e Roxo",
        categoria: "quiksilver",
        preco: "R$ 380,00",
        imagens: [
            "imagens/nike/quik roxo.jpeg",
            "imagens/nike/quik roxo 1.jpeg",
            "imagens/nike/quik roxo 2.jpeg"
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver Preto e Roxo."
    },
    {
        nome: "Boné Quiksilver Preto e Prata",
        categoria: "quiksilver",
        preco: "R$ 280,00",
        imagens: [
            "imagens/quiksilver/quik preto 1.jpeg",
            "imagens/quiksilver/quik preto 2.jpeg",
            "imagens/quiksilver/quik preto 3.jpeg",
            "imagens/quiksilver/quik preto 4.jpeg"
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver Preto e Prata."
    },
    {
        nome: "Boné Quiksilver Rosa",
        categoria: "quiksilver",
        preco: "R$ 380,00",
        imagens: [
            "imagens/quiksilver/quik rosa.jpeg",
            "imagens/quiksilver/quik rosa 1.jpeg",
            "imagens/quiksilver/quik rosa 2.jpeg"
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver Rosa."
    },
    {
        nome: "Boné Quiksilver Prata",
        categoria: "quiksilver",
        preco: "R$ 380,00",
        imagens: [
            "imagens/quiksilver/quik branco.jpeg",
            "imagens/quiksilver/quik branco 1.jpeg",
            "imagens/quiksilver/quik branco 2.jpeg",
            "imagens/quiksilver/quik branco 3.jpeg"
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver Prata."
    },
    {
        nome: "Boné Quiksilver Azul Claro",
        categoria: "quiksilver",
        preco: "R$ 380,00",
        imagens: [
            "imagens/quiksilver/quiksilver-azul-frente.jpg",
            "imagens/quiksilver/quiksilver-azul-lado.jpg",
            "imagens/quiksilver/quiksilver-azul-emcima.jpg"
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver Azul ."
    },
    {
        nome: "Boné Quiksilver Azul Clarinho",
        categoria: "quiksilver",
        preco: "R$ 180,00",
        precoDescricao: "só o símbolo",
        precoRegulagem: "R$ 200,00",
        precoNome: "R$ 280,00",
        imagens: [
            "imagens/quiksilver/quiksilverazulclarinhofrente.jpg",
            "imagens/quiksilver/quiksilverazulclarinho.jpg",
            "imagens/quiksilver/quiksilverazulclarinhodentro.jpg"
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver Azul Clarinho."
    },
    {
        nome: "Boné Quiksilver Branco e Preto",
        categoria: "quiksilver",
        preco: "R$ 380,00",
        imagens: [
            "imagens/quiksilver/quiksilver-branco-e-preto-logo.jpg",
            "imagens/quiksilver/quiksilver-preto-e-branco-lado.jpg",
            "imagens/quiksilver/quiksilver-lado-preto-ebranco.jpg"
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver Branco e Preto."
    },
    {
        nome: "Boné Quiksilver Cinza",
        categoria: "quiksilver",
        preco: "R$ 350,00",
        imagens: [
            "imagens/quiksilver/quiksilver-cinza-frente.jpg",
            "imagens/quiksilver/quiksilver-cinza-lado.jpg",
            "imagens/quiksilver/quiksilver-cinza.jpg"
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver Cinza."
    },
    
    {
        nome: "Boné Quiksilver Letras Vermelhas",
        categoria: "quiksilver",
        preco: "R$ 299,99",
        imagens: [
            "imagens/quiksilver/quiksilver-letras-vermelhas-na-cabeca.jpg",
            "imagens/quiksilver/quiksilver-letras-vermelhas-atras.jpg",
            "imagens/quiksilver/quiksilver-letras-vermelhas-lados.jpg"
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver Letras Vermelhas."
    },
    
    {
        nome: "Boné Quiksilver Roxo e Verde",
        categoria: "quiksilver",
        preco: "R$ 420,00",
        imagens: [
            "imagens/quiksilver/quiksilver-roxo-e-verde-frente.jpg",
            "imagens/quiksilver/quiksilver-roxo-e-verde-lado.jpg",
            "imagens/quiksilver/quiksilver-roxo-e-verde-logo.jpg",
            "imagens/quiksilver/quiksilver-roxo-e-verde.jpg"
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver Roxo e Verde."
    },
    {
        nome: "Boné Quiksilver Vermelho",
        categoria: "quiksilver",
        preco: "R$ 250,00",
        precoRegulagem: "R$ 280,00",
        imagens: [
            "imagens/quiksilver/quiksilver-vermelho-frente.jpg",
            "imagens/quiksilver/quiksilver-vermelho-atras.jpg"
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver Vermelho."
    },
    {
        nome: "Boné Quiksilver Branco com Azul",
        categoria: "quiksilver",
        preco: "R$ 250,00",
        precoRegulagem: "R$ 280,00",
        imagens: [
            "imagens/quiksilver/quiksilverbrancocomazul.jpg",
            "imagens/quiksilver/quiksilverbrancocomazulatras.jpg",
            "imagens/quiksilver/quiksilverbrancocomazullado.jpg"
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver Branco com Azul."
    },
    {
        nome: "Boné Quiksilver Verde com Roxo",
        categoria: "quiksilver",
        preco: "R$ 250,00",
        precoRegulagem: "R$ 280,00",
        imagens: [
            "imagens/quiksilver/quiksilververdecomroxo.jpg"
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver Verde com Roxo."
    },
    {
        nome: "Boné Quiksilver Metade Metade",
        categoria: "quiksilver",
        preco: "R$ 250,00",
        precoRegulagem: "R$ 280,00",
        imagens: [
            "imagens/quiksilver/quiksilvermetademetadelogo.jpg",
            "imagens/quiksilver/quiksilvermetademetade.jpg"
            
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver Metade Metade."
    },
    {
        nome: "Boné Quiksilver Letreiro",
        categoria: "quiksilver",
        preco: "R$ 180,00",
        precoDescricao: "só o símbolo",
        precoRegulagem: "R$ 200,00",
        precoNome: "R$ 280,00",
        imagens: [
            "imagens/quiksilver/quiksilverletreiro.jpg"
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver Letreiro."
    },
    {
        nome: "Boné Quiksilver Preto e Azul",
        categoria: "quiksilver",
        preco: "R$ 280,00",
        imagens: [
            "imagens/quiksilver/quiksilverpca2.jpg",
            "imagens/quiksilver/quiksilverpca1.jpg",
            "imagens/quiksilver/quiksilverpca3.jpg"
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver Preto e Azul."
    },
    {
        nome: "Boné Quiksilver Preto e Vermelho",
        categoria: "quiksilver",
        preco: "R$ 180,00",
        precoDescricao: "só o símbolo",
        precoRegulagem: "R$ 200,00",
        precoNome: "R$ 280,00",
        imagens: [
            "imagens/quiksilver/quiksilverpcv1.jpg",
            "imagens/quiksilver/quikv1.jpg"
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver Preto e Vermelho."
    },
    {
        nome: "Boné Quiksilver Cinza e Preto",
        categoria: "quiksilver",
        preco: "R$ 180,00",
        precoDescricao: "só o símbolo",
        precoRegulagem: "R$ 200,00",
        precoNome: "R$ 280,00",
        imagens: [
            "imagens/quiksilver/quiksilverccp2.jpg",
            "imagens/quiksilver/quiksilverccp1.jpg",
            
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver Cinza e Preto."
    },
    {
        nome: "Boné Quiksilver Brasil",
        categoria: "quiksilver",
        preco: "R$ 280,00",
        imagens: [
            "imagens/quiksilver/quiksilverbr1.jpg"
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver Brasil."
    },
    {
        nome: "Boné Quiksilver Preto",
        categoria: "quiksilver",
        preco: "R$ 280,00",
        imagens: [
            "imagens/quiksilver/quiksilverpretob1.jpg",
            "imagens/quiksilver/quiksilverpretob2.jpg",
            "imagens/quiksilver/quiksilverpretob3.jpg"
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver Preto."
    },
    {
        nome: "Boné Quiksilver Roxo",
        categoria: "quiksilver",
        preco: "R$ 280,00",
        imagens: [
            "imagens/quiksilver/quikroxo1.jpg",
            "imagens/quiksilver/quikroxo2.jpg"
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver Roxo."
    },
    {
        nome: "Boné Quiksilver preto e Branco",
        categoria: "quiksilver",
        preco: "R$ 150,00",
        precoRegulagem: "R$ 180,00",
        imagens: [
            "imagens/quiksilver/quiks1.jpg",
            "imagens/quiksilver/quiks2.jpg",
            "imagens/quiksilver/qukisb.jpg"
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver Preto e Branco."
    },
    {
        nome: "Boné Quiksilver branco e preto",
        categoria: "quiksilver",
        preco: "R$ 280,00",
        imagens: [
            "imagens/quiksilver/quikb2.jpg",
            "imagens/quiksilver/quikb1.jpg",
            "imagens/quiksilver/quikb3.jpg"
        ],
        whatsapp: "Salve Caio! Quero encomendar este Boné Quiksilver."
    },
    {
        nome: "Boné Quiksilver ",
        categoria: "quiksilver",
        preco: "R$ 280,00",
        imagens: [
            "imagens/quiksilver/quikla2.jpg",
            "imagens/quiksilver/quikla.jpg",
            "imagens/quiksilver/quikla1.jpg"
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver LA."
    },
    {
        nome: "Boné Quiksilver Coleção ",
        categoria: "quiksilver",
        preco: "R$ 280,00",
        imagens: [
            "imagens/quiksilver/quika1.jpg",
            "imagens/quiksilver/quikaa1.jpg",
            "imagens/quiksilver/quika2.jpg"
        ],
        whatsapp: "Salve Caio! Quero encomendar este Boné Quiksilver."
    },
    {
        nome: "Boné Quiksilver branco e preto",
        categoria: "quiksilver",
        preco: "R$ 280,00",
        imagens: [
            "imagens/quiksilver/quiklb1.jpg"
        ],
        whatsapp: "Salve Caio! Quero encomendar o Boné Quiksilver LB."
    },
];
