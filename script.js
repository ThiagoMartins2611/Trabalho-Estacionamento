//variaveis
let validadorDePreenchimento = true
let temQuePagar = 0;

const Hisencao = 15 * 60 * 1000; // valor de referencia para isencao (15minut em ms)
const hora = 60 * 60 * 1000; // valor de referencia para hora (1 hora em ms)

const form = document.querySelector("#formulario");

const inputPlaca = document.querySelector("#placa");
const inputEntrada = document.querySelector("#entrada"); // valor 2 da formula (entrada 2)
const inputSaida = document.querySelector("#saida"); // valor de 1 da formula (entrada 1)

const labelPlaca = document.querySelector("#labelPlaca");
const labelEntrada = document.querySelector("#labelEntrada");
const labelSaida = document.querySelector("#labelSaida");



function validarPlaca(placa) {
  
  const placaLimpa = placa.replace(/[^a-zA-Z0-9]/g, '').toUpperCase(); //remove espaços e hífen, deixando tudo em maiúsculo

  
  const regexPlaca = /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/; //regex para padrão antigo (3 letras + 4 números) ou Mercosul (3 letras + 1 número + 1 letra + 2 números)

  return regexPlaca.test(placaLimpa);
}



function calculo(valorEntrada, valorSaida){
    let isento
    let tempoPerm
    temQuePagar = 0

    if (valorSaida < valorEntrada) return 'Erro: Confira data entrada e saida'

    const dataEntrada = new Date(valorEntrada);
    const dataSaida = new Date(valorSaida);

    const diferencaMs = dataSaida.getTime() - dataEntrada.getTime();

    console.log(diferencaMs)

    if (diferencaMs < 0) return "Erro: Confira data entrada e saida"

    if (diferencaMs > Hisencao) {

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

    console.log(tempoPerm, ' ',temQuePagar, ' ', isento, ' ', diferencaMs)
    return [tempoPerm, temQuePagar, isento]
    
}



function cardResponse(placa, [tempoPerm, valorPagar, isento]) {

    let section = document.getElementById('localForms')
    let card = document.createElement('div')
    card.id = "ResponseCard"

    card.innerHTML = `
        <h1>
            Placa do Carro: ${placa}
        </h1>
        <p>
            Horario de Permanencia: ${tempoPerm}
        </p>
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


    section.appendChild(card);
}



//mudança de cor da borda quando focado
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

    console.log("teste")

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


        console.log(valorEntrada, valorSaida, "PERTO DOS INPUTS")
        let resultado = calculo(valorEntrada, valorSaida);

        if(typeof(resultado) == "object"){

            cardResponse(valorPlaca, resultado)

        }else{
            let pErro = document.createElement('p')
            pErro.id = "erroMensage"
            pErro.textContent = resultado;
            

            form.appendChild(pErro)
            
            setTimeout(()=>{
                console.log('oi acabou meu tempo morri fui de vasco explodi')
                form.removeChild(pErro)
            }, 3000)

        }

        
        inputEntrada.value = ''
        inputSaida.value = ''

    }

});



console.log(validadorDePreenchimento)
