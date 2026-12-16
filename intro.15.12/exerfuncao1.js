function maiordeidade(idade) {
    if(idade >= 18) {
        return true
    }
    else{
        return false
    }
}
    console.log(maiordeidade(17))
    console.log(maiordeidade(19))
    console.log(maiordeidade(30))

    /* EXEMPLO 2 */

    function celsiusparafahrenheit(c) {
        F = c * 1.8 + 32
        return F
    }
    console.log(celsiusparafahrenheit(0))
    console.log(celsiusparafahrenheit(32))

    /*Exercício 2*/

    function calcularmedia (n1 = 7, n2 = 7, n3 = 7) {
        media = (n1 + n2 + n3) / 3

        if(media >= 7){
            return "Aprovado";
        }
        else if (media >= 5 && media <= 6) {
            return "Recuperação";
        }
        else {
            return "Reprovado";
        }
    }

    console.log(calcularmedia(6, 5, 4));
    console.log(calcularmedia(7, 7, 7));
    console.log(calcularmedia(3, 2, 0));

    

    