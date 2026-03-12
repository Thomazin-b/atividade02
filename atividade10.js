let senhaCorreta = "1234";
 
let senhaDigitada = prompt("Digite a senha:");
 
if (senhaDigitada == senhaCorreta) {
    alert("Senha correta! Acesso permitido.");
} else {
    alert("Senha incorreta! Acesso negado.");
}