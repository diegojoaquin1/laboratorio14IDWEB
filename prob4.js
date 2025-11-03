function numRandom (min,max){
    return Math.round(Math.random()*(max-min+1))+min;
}
console.log(numRandom(10,15));
console.log(numRandom(1,100));
console.log(numRandom(5,20));