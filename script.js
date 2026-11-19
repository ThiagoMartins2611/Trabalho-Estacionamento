//variaveis
let validadorDePreenchimento = true
let temQuePagar = 0;

const form = document.querySelector("#formulario");

const inputPlaca = document.querySelector("#placa");
const inputEntrada = document.querySelector("#entrada");
const inputSaida = document.querySelector("#saida");

const labelPlaca = document.querySelector("#labelPlaca");
const labelEntrada = document.querySelector("#labelEntrada");
const labelSaida = document.querySelector("#labelSaida");


//mudança de cor da borda quando focado
inputPlaca.addEventListener('focus', ()=>{
    inputPlaca.style.border = "1px solid black"
    labelPlaca.textContent = "Digite a Placa"
    labelPlaca.style.color = "black"
});

inputEntrada.addEventListener('focus', ()=>{
    inputEntrada.style.border = "1px solid black"
    labelEntrada.textContent = "Digite o Horario da Entrada"
    labelEntrada.style.color = "black"
});

inputSaida.addEventListener('focus', ()=>{
    inputSaida.style.border = "1px solid black"
    labelSaida.textContent = "Digite o Horario da Saida"
    labelSaida.style.color = "black"
});


//funções do submit das respostas
form.addEventListener('submit', (event)=>{
   event.preventDefault(); 

   let valorPlaca = inputPlaca.value.trim();
   let valorEntrada = inputEntrada.value.trim();
   let valorSaida = inputSaida.value.trim();

   console.log("teste")

   if(valorPlaca == "" || valorEntrada == "" || valorSaida == ""){
        if(valorPlaca == ""){
            inputPlaca.style.border = "1px solid red"
            labelPlaca.textContent = "Digite a Placa*"
            labelPlaca.style.color = "red"
        }

        if(valorEntrada == ""){
            inputEntrada.style.border = "1px solid red"
            labelEntrada.textContent = "Digite o Horario da Entrada*"
            labelEntrada.style.color = "red"
        }
        
        if(valorSaida == ""){
            inputSaida.style.border = "1px solid red"
            labelSaida.textContent = "Digite o Horario da Saida*"
            labelSaida.style.color = "red"
        }

        
   }else{
        
        

   }

});




console.log(validadorDePreenchimento)




// Página index.html com formulário contendo:
// o campo de texto para a placa;
// o campo de data/hora para entrada (datetime-local);
// o campo de data/hora para saída (datetime-local);
// o botão "Calcular".
// 2. Arquivo style.css com estilização própria.
// 3. Arquivo script.js que:
// o impeça o recarregamento da página ao enviar o formulário;
// o converta os valores dos campos de data/hora em objetos Date;
// o calcule a diferença entre as datas subtraindo os dois objetos Date (o
// resultado vem em milissegundos) — o método getTime() pode ser usado para
// deixar isso explícito no código;
// o converta a diferença para horas (dividindo por 1000 * 60 * 60 ou 3600000);
// o aplique a regra dos 15 minutos de isenção;
// o cobre R$ 10,00 por hora ou fração iniciada;
// o exiba na tela a placa, o tempo de permanência e o valor a pagar (ou a mensagem
// de isenção).
// 4. Validar se os campos foram preenchidos e se a saída é posterior à entrada

const isencao = 15 * 60 * 1000;
const hora = 60 * 60 * 1000;    

const diferencaMs = data2 - data1;

if (diferencaMs > isencao) {

    temQuePagar += 10;

    const tempoRestanteMs = diferencaMs - hora;

    if (tempoRestanteMs > 0) {
        if ((tempoRestanteMs / hora) - (parseInt(tempoRestanteMs / hora)) > 0){
            temQuePagar += 10
        }
        const horasExtras = parseInt(tempoRestanteMs / hora)
        temQuePagar += horasExtras * 10;
    }
}

console.log(temQuePagar); 