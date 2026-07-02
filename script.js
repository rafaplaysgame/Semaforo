function semaforo(){
let cor, resultado;
cor=parseInt(document.getElementById("escolha").value);
switch (cor){
case 1:
    resultado="Pare!";
    break;
case 2:
    resultado="Atenção!";
    break;
case 3:
    resultado="Siga em frente!";
    break;
    default: 
    result.innerHTML= "Inválido";}

result.innerHTML=resultado;
}