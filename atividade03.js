let N1 = window.prompt("Digite o Numero 1");
let N2 = window.prompt("Digite o Numero 2");

N1 = Number(N1);
N2 = Number(N2);

if (N1>N2) {
    window.document.writeln(`o N1 e Maior`);
}
if (N2>N1) {
    window.document.writeln(`o N2 e Maior`);
}
else  {
    window.document.writeln(`os numeros sao iguais `);
}
