let actual = document.getElementById("scrupper");
let num1 = actual.value;
let op="";
const numerosGuardados = [];

function ponerNumero(e){
    actual.value = (actual.value + "" + e);
}

function operatoria(a){
    op = a;
    num1 = actual.value;
    actual.value = "";
}




function igual()
{
    if(op == "suma")
    {
        actual.value = (parseInt(num1)+parseInt(actual.value));
    }
    if(op == "resta")
    {
        actual.value = (parseInt(num1)-parseInt(actual.value));
    }
    if(op == "division")
    {
        actual.value = (parseInt(num1)/parseInt(actual.value));
    }
    if(op == "multiplicacion")
    {
        actual.value = (parseInt(num1)*parseInt(actual.value));
    }
    op="";
}

function guardarNumero(){
    numerosGuardados.push(actual.value);
    console.log(numerosGuardados[0])
}
function dejarNumero(){
    actual.value = numerosGuardados[numerosGuardados.length-1]
}

function borrarDigito(){
    actual.value = actual.innerHTML.slice(0,-1)
}