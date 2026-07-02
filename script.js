let a = Number(prompt("Digite o valor de A:"));
let b = Number(prompt("Digite o valor de B:"));
let c = Number(prompt("Digite o valor de C:"));

if(((b * b) - (4 * a * c)) < 0) {
    alert("Não existe raiz real.");
} else {
    alert ("x1 = " + ((-b + ((Math.sqrt((b * b) - (4 * a * c)))) / (2 * a))));
    alert ("x2 = " + ((-b - ((Math.sqrt((b * b) - (4 * a * c)))) / (2 * a))));
}