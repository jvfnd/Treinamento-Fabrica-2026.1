alert("Bem Vindo Camarada")

const numeroAleatorio = parseInt(Math.random()* 100) + 1;

let chute = parseInt(prompt("digite um número de 1 a 100"));

let tentativas = 1;

while(chute != numeroAleatorio){

    
    
    if(chute > numeroAleatorio){
        tentativas++;
        chute = prompt("ta abaixo doutor")
    }
    else if(chute < numeroAleatorio){
        tentativas++;
        chute = prompt("ta acima doutor")
    }
        
    else if(chute == numeroAleatorio){
        console.log("tu é pica moleque")
        break
    }
        
}

console.log(numeroAleatorio);
console.log("número de tentativas: "+ tentativas)