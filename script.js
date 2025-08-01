
//quando ambos forem falso
//not inverte o valor

//let numero1 = parseFloat(prompt("Digite o primeiro número:"));
//let numero2 = parseFloat(prompt("Digite o segundo número:"));

//if (numero1 > 0 && numero2 > 0) {
//   console.log("Ambos os números são positivos.");
//}

//else if (numero1 > 0 || numero2 > 0) {
//    console.log("Pelo menos um dos números é positivo.");
//}

//else {
//    console.log("Nenhum dos números é positivo.");
//}

//let numero = 20
//let numeroString = '20';
//console.log(numero === numeroString)
//atv 02
//let numero1 = prompt("Digite o primeiro número:");
//let numero2 = prompt("Digite o segundo número:");
//numero1 = Number(numero1);
//numero2 = Number(numero2);
//console.log("numero1 == numero2:", numero1 == numero2);  
//console.log("numero1 === numero2:", numero1 === numero2);
//console.log("numero1 != numero2:", numero1 != numero2);   
//console.log("numero1 !== numero2:", numero1 !== numero2); 
//console.log("numero1 < numero2:", numero1 < numero2);     
//console.log("numero1 > numero2:", numero1 > numero2);     
//console.log("numero1 <= numero2:", numero1 <= numero2);  
//console.log("numero1 >= numero2:", numero1 >= numero2);

//let idade = 19;
//if (idade > 18){
  //  console.log("Você é maior de idade.")
//}

//let media =10;
//if (media >= 7){
   // console.log("Aprovado")
//}
//else if (media < 7 && media >3){
 //   console.log("Recuperação")
//}
//else if (media < 3 ){
  //  console.log("Reprovado")
//}
//else {
   // console.log("Opção inválida")
//}
//atv 03

let numero1 = parseFloat(prompt("Digite o primeiro número:"));
let numero2 = parseFloat(prompt("Digite o segundo número:"));

let operacao = prompt("Digite a operação desejada: ");

let resultado;

switch (operacao) {
  case "+":
    resultado = numero1 + numero2;
    console.log(`Resultado: ${numero1} + ${numero2} = ${resultado}`);
    break;

  case "-":
    resultado = numero1 - numero2;
    console.log(`Resultado: ${numero1} - ${numero2} = ${resultado}`);
    break;

  case "*":
    resultado = numero1 * numero2;
    console.log(`Resultado: ${numero1} * ${numero2} = ${resultado}`);
    break;

  case "/":
    if (numero2 !== 0) {
      resultado = numero1 / numero2;
      console.log(`Resultado: ${numero1} / ${numero2} = ${resultado}`);
    } else {
      console.log("Erro: Divisão por zero não é permitida.");
    }
    break;

  default:
    console.log("Operação inválida.");
    break;
}
