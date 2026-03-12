let Numero = window.prompt("Digite o Numero");

numero = Number(Numero);

if (Numero > 0) {
    window.document.writeln(`o numero e positivo`);
}

if (Numero < 0) {
    window.document.writeln(`o numero e negativo`);
}

else  {
    window.document.writeln(`o numero e zero `);
}