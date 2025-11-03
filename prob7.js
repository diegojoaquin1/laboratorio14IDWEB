function gradosARadianes(grados){
    const radianes= grados*(Math.PI/180);
    const seno= Math.sin(grados);
    const coseno= Math.cos(grados);

    console.log(`Radianes: ${radianes}`);
    console.log(`Seno: ${seno}`);
    console.log(`Coseno: ${coseno}`);
    
}
gradosARadianes(180);
gradosARadianes(90);
