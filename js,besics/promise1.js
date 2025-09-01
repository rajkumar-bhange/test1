function PreparingFood() {
    return new Promise(result=>{
        setTimeout(() => {
            console.log("Preparing maggie");
            result("# food oreparing don");

        }, 1000);
    })
    
}
function Ingredients() {
    return new Promise(result=>{
        setTimeout(() => {
            console.log("Maggie, Carrot, Tomato, Green Peas");
            result("# ingredients is done");
        }, 2000);
    })
}
function cuttingVegies() {
    return new Promise(result=>{
        setTimeout(() => {
            console.log("Vegetbles are being cut");
            result("# cuttingVegies is don");
        }, 3000);
    })
}

// async function rty() {
  
//     await PreparingFood();
//     await Ingredients();
//     await cuttingVegies();
// }
// rty();

PreparingFood()
.then((mag1)=>{
console.log(mag1);
return Ingredients();

})
.then((mag2)=>{
    console.log(mag2);
return cuttingVegies();    
})
.then((mag3)=>{
    console.log(mag3);
    console.log(" All steps done, time to cook!");
    
    
})
.catch((err)=>{
    console.log("erroe",arr);
    
})