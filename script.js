//variaveis
let validadorDePreenchimento = true
let temQuePagar = 0;

const HorarioIsencao = 15 * 60 * 1000; // valor de referencia para isencao (15minut em ms)
const hora = 60 * 60 * 1000; // valor de referencia para hora (1 hora em ms)

const form = document.querySelector("#formulario");

const inputPlaca = document.querySelector("#placa");
const inputEntrada = document.querySelector("#entrada"); // valor 2 da formula (entrada 2)
const inputSaida = document.querySelector("#saida"); // valor de 1 da formula (entrada 1)

const labelPlaca = document.querySelector("#labelPlaca");
const labelEntrada = document.querySelector("#labelEntrada");
const labelSaida = document.querySelector("#labelSaida");


//Validador de placa utilzando regex para validar tanto o padrão antigo quanto o padrão Mercosul
function validarPlaca(placa) {
  
  const placaLimpa = placa.replace(/[^a-zA-Z0-9]/g, '').toUpperCase(); //remove espaços e hífen, deixando tudo em maiúsculo

  
  const regexPlaca = /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/; //regex para padrão antigo (3 letras + 4 números) ou Mercosul (3 letras + 1 número + 1 letra + 2 números)

  return regexPlaca.test(placaLimpa);
}

//função que calcula o tempo em horas e valor a ser pago, além de verificar se está isento ou não
function calcularTempoEValor(valorEntrada, valorSaida){
    let isento
    let tempoPerm
    temQuePagar = 0

    if (valorSaida < valorEntrada) return 'Erro: Confira data entrada e saida'

    const dataEntrada = new Date(valorEntrada);
    const dataSaida = new Date(valorSaida);

    const diferencaMs = dataSaida.getTime() - dataEntrada.getTime();


    if (diferencaMs < 0) return "Erro: Confira data entrada e saida"

    if (diferencaMs > HorarioIsencao) {

        isento = false

        temQuePagar += 10;

        const tempoRestanteMs = diferencaMs - hora;

        if (tempoRestanteMs > 0) {
            if ((tempoRestanteMs / hora) - (parseInt(tempoRestanteMs / hora)) > 0) {
                temQuePagar += 10
            }
            const horasExtras = parseInt(tempoRestanteMs / hora)
            temQuePagar += horasExtras * 10;
        }
    } else {
        isento = true
    }

    tempoPerm = diferencaMs / hora

    
    return [tempoPerm, temQuePagar, isento]
    
}

//Função que gera o cartão que mostra as informações sobre o estacionamento
function gerarCardResposta(placa, [tempoPerm, valorPagar, isento]) {

    let main = document.getElementById('main')
    let card = document.createElement('div')
    card.id = "ResponseCard"

    card.innerHTML = `
        <h1>
            Placa do Carro: ${placa}
        </h1>
        <h2>
            Horario de Permanencia: ${tempoPerm}h
        </h2>
        <h2>
            Total a Pagar: ${(()=>{
                if(isento){
                   return "isento" 
                }else{
                    return `R$ ${valorPagar} `
                }
            })()}
        </h2>
    `


    main.appendChild(card);
}



//mudança de cor da borda quando focado, para sempre quando você tentar voltar a digitar após o erro ele volte ao normal
inputPlaca.addEventListener('focus', () => {
    inputPlaca.style.border = "1px solid black"
    labelPlaca.textContent = "Digite a Placa"
    labelPlaca.style.color = "black"
});

inputEntrada.addEventListener('focus', () => {
    inputEntrada.style.border = "1px solid black"
    labelEntrada.textContent = "Digite o Horario da Entrada"
    labelEntrada.style.color = "black"
});

inputSaida.addEventListener('focus', () => {
    inputSaida.style.border = "1px solid black"
    labelSaida.textContent = "Digite o Horario da Saida"
    labelSaida.style.color = "black"
});


//funções do submit das respostas
form.addEventListener('submit', (event) => {
    event.preventDefault();
    let cardAnterior = document.getElementById("ResponseCard");
    if(cardAnterior) cardAnterior.remove();

    let valorPlaca = inputPlaca.value.trim();
    let valorEntrada = inputEntrada.value.trim();
    let valorSaida = inputSaida.value.trim();


    //analisa se está vazio ou se a placa é valida, caso não seja ele mostra o erro na tela
    if (valorPlaca == "" || valorEntrada == "" || valorSaida == "" || !validarPlaca(valorPlaca)) {
        if (valorPlaca == "") {
            inputPlaca.style.border = "1px solid red"
            labelPlaca.textContent = "Digite a Placa*"
            labelPlaca.style.color = "red"
        }

        if (valorEntrada == "") {
            inputEntrada.style.border = "1px solid red"
            labelEntrada.textContent = "Digite o Horario da Entrada*"
            labelEntrada.style.color = "red"
        }

        if (valorSaida == "") {
            inputSaida.style.border = "1px solid red"
            labelSaida.textContent = "Digite o Horario da Saida*"
            labelSaida.style.color = "red"
        }

        if(!validarPlaca(valorPlaca)){
            inputPlaca.style.border = "1px solid red"
            labelPlaca.textContent = "Digite uma Placa valida*"
            labelPlaca.style.color = "red"
        }

    } else {


        let resultado = calcularTempoEValor(valorEntrada, valorSaida);

        //analisa se o resultado é um objeto (array) ou uma string de erro, caso seja um erro ele mostra na tela
        if(typeof(resultado) == "object"){

            gerarCardResposta(valorPlaca, resultado)

        }else{
            let pErro = document.createElement('p')
            pErro.id = "erroMensage"
            pErro.textContent = resultado;
            

            form.appendChild(pErro)
            
            setTimeout(()=>{
                form.removeChild(pErro)
            }, 4000)

        }

        
        inputEntrada.value = ''
        inputSaida.value = ''

    }

});




