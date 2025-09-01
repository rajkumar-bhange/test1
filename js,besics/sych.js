//Synchronous means code is executed line by line, one at a time,
//  and each line waits for the previous one to finish.


// function task1(){
//     setTimeout(()=>{

    
//     console.log("task1 is excuted");
//     },3000)
// }
// task1();
// function task2(){
//     setTimeout(() => {
//         console.log("task2 is excuted");
//     }, 4000);
    
    
// }
// task2();
//  const task3=()=>{
//     setTimeout(() => {
//         console.log("task3 is excuted");
//     }, 5000);
    
    
//  }
//  task3();

//  const task4=()=>{
//     setTimeout(() => {
//         console.log("task4 is excuted");
        
//     },1000);
//  }
//  task4();



///asynchronice
const task5=()=>{
    setTimeout(() => {
        console.log("task5");
        
    }, 3000);
}
task5();

const task6=()=>{
    setTimeout(() => {
        console.log("task6");
        
    }, 6000);
}
task6();

const task7=()=>{
    setTimeout(() => {
        console.log("task7");
        
    }, 1000);
}
task7();










 
