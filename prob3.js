function redondeo (precio) {
    console.log(`redondeo hacia abajo: ${Math.floor(precio)}`);
    console.log(`redondeo hacia arriba: ${Math.ceil(precio)}`);
    console.log(`redondeo normal: ${Math.round(precio)}`);
} 
   redondeo(12.49);
   redondeo(12.5);

   