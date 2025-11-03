function generarContraseña (){
    let contraseña="";
    for (let i=0;i<6;i++){
        const digito=Math.round(Math.random()*10);
        contraseña+=digito;
    }
    console.log(`Contraseña generada: ${contraseña}`);
    return contraseña
}
generarContraseña();

