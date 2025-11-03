function numRandom (min,max){
    return Math.round(Math.random()*(max-min+1))+min;
}

function sumaDados (){
    const dado1=numRandom(1,6);
    const dado2=numRandom(1,6);
    const suma=dado1+dado2;

    console.log(`Dado1: ${dado1}`);
    console.log(`Dado2: ${dado2}`);
    console.log(`Suma: ${suma}`);
    return suma;
}
sumaDados();



