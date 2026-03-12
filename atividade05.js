let N1 = window.prompt("Digite o Numero 1");
let N2 = window.prompt("Digite o Numero 2");

N1 = Number(N1);
N2 = Number(N2);

soma = (N1 + N2)
subtracao = ( N1 - N2)
multiplicacao = ( N1 * N2)
divisao = ( N1 / N2)

window.document.writeln(`Valor da soma : R$ ${soma}<br/>`);
window.document.writeln(`Valor da subtraçao : R$ ${subtracao}<br/>`);
window.document.writeln(`Valor da multiplicaçao : R$ ${multiplicacao}<br/>`);
window.document.writeln(`Valor da divisao: R$ ${divisao}<br/>`);


