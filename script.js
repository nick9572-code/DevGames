// Vamos trabalhar com arrays para simular um banco de dados
// essa array vai armazenar nossos jogos
const nomes = [
    "assassins",
    "skyrim",
    "metal",
    "elden",
    "shadow",
]

const precos = [199.90, 79.99, 99.90, 299.90, 120.90]

// Inicialmente, nenhum jogo foi adicionado no carrinho
let quantidades = [0,0,0,0,0]

// Exemplo:
// nomes[0] -> God of War Ragnarok
// precos[0] -> 199.90
// quantidades[0] -> 0

// =========================================
// 1. ADICIONAR JOGO
//===========================================

//Lembrando que uma função é um bloco de código  que realiza uma tarefa. O parÂmetro "indice" recebe a posição do jogo escolhido
function adicionarJogo(indice){
    // Pega a quantidade atual e soma 1
    // Exemplo se a quantidade era 2, passa a ser 3
    quantidades[indice] = quantidades[indice] + 1
    // chama outra função para a tualizar o HTML
    atualizarTela()
}

//====================================
//2. REMOVER JOGO
//====================================
function removerJogo(indice){
    // o if verifica se a quantidade é maior que zero
    // isso impede que a quantidade fique negativa
    if(quantidades[indice] > 0){
        // Subtrai uma unidade da quantidade atual
        quantidades[indice] = quantidades[indice] - 1
    }
    atualizarTela()
}

//==========================================
//3. CALCULAR SUBTOTAL
//==========================================

// Esta função não recebe parâmetros, pois utiliza os arrays qye já foram declarados
function calcularSubtotal(){
    // Variável que acumula os valores da compra
    let subtotal = 0
    // FOR: estrutura que repete instruções
    // let i = 0 -> começa na posição 0
    // precos.length -> quantidade de elementos dessa array
    // i++ -> aumenta i em uma unidade
    for(let i=0; i < precos.length; i++ ){
        // Multiplica o preço pela quantidade e acumula
        // Exemplo: 199.90 * 2 = 39.80
        subtotal = subtotal + precos[i] * quantidades[i]
    }
    //RETURN: devolve o resultado para quem chamou a função
    return subtotal
}

// ============================================
// 4. CALCULAR DESCONTO
//=============================================
// Recebe o subtotal como parâmetro
// Ex: calcularDesconto(200)

function calcularDesconto(subtotal){
    let percentual = 0
    // DOM: permite que javascript acesse o HTML
    // document -> representa o documento HTML
    // getElementById -> procura um elemento pelo id 
    // value -> captura o valor de um campo

    let pagamento = document.getElementById('pagamento').value

    // trim() -> remove os espaços do início e do final 
    // toUpperCase() -> transforma o texto em maíuscula

    let cupom = document.getElementById('cupom').value.trim().toUpperCase()
    // === compara se os valores e os tipos são iguais
    // Se o pagamento for Pix, adiciona 5% de desconto
    if(pagamento === 'pix' ) {
        percentual = percentual + 0.05
    }
    // Se o cupom estiver correto, adiciona mais 10%
    if(cupom === 'DEV10') {
        percentual = percentual + 0.10
    }
    // Os descontos são cumulativos : 5% + 10% = 15%
    //Exemplo: 200 * 0.15 = 30 reais de desconto
    return subtotal * percentual

}

//====================================================
//5.CALCULAR TOTAL
//====================================================

function calcularTotal(){
    //chama a função e guarda o valor retornado
    let subtotal = calcularSubtotal()
    //subtrair o desconto do subtotal
    //EX: 200 - 30 = 170
    return subtotal - calcularDesconto(subtotal)
}

//====================================================
//6.FORMATAR A MOEDA
//====================================================

function formatarMoeda(valor){
    //toLocalString() é um metodo nativo do js 
    //pt-BR -> padrão brasileiro
    //currency -> formatação monetaria
    //BRL -> real brasileiro
    return valor.toLocaleString('pt-BR',{
        style: 'currency',
        currency: 'BRL'
    })
}

//==========================
//7.ATUALIZAR A TELA
//==========================

//Esta função conecta os dados js ao HTML.Sempre que o carrinho mudar ela devera ser executada 

function atualizarTela(){
    //Localiza o elemento HTML com o id="lista"
    //texContent permite alterar o texto de um elemento
    //As aspas vazias limpam o conteudo anterior
    let lista = document.getElementById('lista')
    lista.textContent = ''

    document.getElementById('mensagem').textContent = ''

    //percorre todo o catalodo do jogo
    for(let i=0; i < nomes.length; i++){
        //o operador + tambem permite juntar textos
        // 'qtd' + 0 -> 'qtd0'
        // 'qtd' + 1 -> 'qtd1'
        //Assim, localizamos o elemento de cada jogo
        document.getElementById('qtd' + i)
        .textContent = quantidades[i]

        //mostra no carrinho somente os jogos selecionados 
        if (quantidades[i] > 0){
            //createElement()cria um elemento no HTML
            //li representa um item da lista
            let item = document.createElement('li')

            //monta o texto com quantidade nome e preço
            //ex: 2x spider man 2 - $499,80

            item.textContent = quantidades[i] + 'x' + nomes[i] + '-' + formatarMoeda(precos[i] * quantidades[i])

            //appendchild() adiciona o item da lista
            lista.appendChild(item)
        }

    }

    //calcula o subtotal utilizando a função ja criada 
    let subtotal = calcularSubtotal()
    //verificar de o carrinho esta vazio
    if (subtotal === 0){
        lista.textContent = 'seu carrinho esta vazio'
    }

    //captura o cupom digitado pelo cliente
    let cupom = document.getElementById('cupom')
    .value.trim().toUpperCase()

    //localiza o elemento que apresentara o aviso
    let aviso = document.getElementById('avisoCupom')

    //verificando os cupons 
    if(cupom === 'DEV10'){
        aviso.textContent = 'cupom valido'
    }else if (cupom !== ''){
        //!== siguinifica diferente de (velor ou tipo)
        aviso.textContent = 'cupom invalido'
    }else{
        aviso.textContent = ''
    }

    // Atualiza os valores apresentados no HTML.
    // Primeiro calcula, depois formata e, por fim, exibe.

    document.getElementById('subtotal')
        .textContent = formatarMoeda(subtotal);

    document.getElementById('desconto')
        .textContent = formatarMoeda(calcularDesconto(subtotal));

    document.getElementById('total')
        .textContent = formatarMoeda(calcularTotal());
}


// ======================================================
// 8. FINALIZAR COMPRA
// ======================================================

// Simula uma compra. Nenhum pagamento real é realizado.

function finalizarCompra() {

    // Localiza o elemento responsável pela mensagem.
    let mensagem = document.getElementById('mensagem');

    // Se o subtotal for zero, o carrinho está vazio.
    if (calcularSubtotal() === 0) {

        mensagem.textContent = 'Adicione pelo menos um jogo.';

    } else {

        // Caso contrário, apresenta o total da compra.
        mensagem.textContent = 'Compra simulada com sucesso! Total: '
            + formatarMoeda(calcularTotal());
    }
}


// ======================================================
// 9. LIMPAR CARRINHO
// ======================================================

function limparCarrinho() {

    // Percorre o array e atribui zero a todas as posições.
    // Antes:  [2, 1, 0, 3, 0]
    // Depois: [0, 0, 0, 0, 0]

    for (let i = 0; i < quantidades.length; i++) {
        quantidades[i] = 0;
    }

    // Limpa o campo do cupom.
    document.getElementById('cupom').value = '';

    // Define Pix como forma de pagamento inicial.
    document.getElementById('pagamento').value = 'pix';

    // Atualiza as informações na página.
    atualizarTela();
}


// ======================================================
// 10. INICIAR O PROGRAMA
// ======================================================

// Criar uma função não significa executá-la.
// Precisamos chamar seu nome seguido de parênteses

// A chamada abaixo atualiza a página assim que
// o JavaScript é executado, após o carregamento do HTML.

atualizarTela();


// ======================================================
// RESUMO DOS CONCEITOS
// ======================================================

// function  → declara uma função.
// parâmetro → informação que a função recebe.
// return    → devolve o resultado de uma função.
// array     → armazena vários valores.
// if        → permite tomar decisões.
// for       → permite repetir instruções.
// DOM       → permite acessar e modificar o HTML.

// HTML       → estrutura da página.
// CSS        → aparência da página.
// JavaScript → lógica e comportamento da página.

// ======================================================