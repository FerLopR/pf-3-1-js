export function addTwoNumbers(a=5,b=7){
  //aqui va tu código
  console.log(a+b)
  console.log(-10 + a)
  console.log(34 + a)
  console.log(15 + a)
   return a + b
}
console.log(addTwoNumbers() + " es la suma de 5 + 7 ")

function suma(a,b){
    return a + b;
}

function resta(c,d){
    return c - d;

}

function multiplicacion(r,t){
    return r * t
}

function division(m,l){
    return m / l;
}

const option = +prompt("Selecciona la opcion\n 1. suma\n 2. resta\n 3. multiplicación\n 4. división");
switch(option){
  case 1:
    const numa = +prompt("Ingresa tu número a");
    const numb = +prompt("Ingresa tu número b");
    alert(suma(numa + numb));
    break;
  case 2:
    const numc = +prompt("Ingresa tu número c");
    const numd = +prompt("Ingresa tu número d");
    alert(resta(numc,numd));
    break;
  case 3:
    const numr = +prompt("Ingresa tu número r");
    const numt = +prompt("Ingresa tu número t");
    alert(multiplicacion(numr*numt));
    break;
  case 4:
    const numm = +prompt("Ingresa tu número m");
    const numl = +prompt("Ingresa tu número l");
    alert(division(numm/numl));
    break;
  default:
    alert("Debes ingresar una opcion valida, en numero");
}
