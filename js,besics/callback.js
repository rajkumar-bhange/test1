// function greet(name, callback) {
//   console.log("Hi " + name);
//   callback();
// }

// function sayGoodbye() {
//   console.log("Goodbye!");
// }
// // function byby(){
// //     console.log("byby");
    
// // }

// greet("Raj",sayGoodbye);

//  function greet(h) {
//    console.log("Hello ");
//    h();
//  }

//  function sayBye() {
//    console.log("Goodbye!");
// }

// function finish() {
//   console.log("All done!");
// }
// greet(sayBye(finish()))



// Chain the calls
// greet("Raj", function () {
//   sayBye();
//   finish();
// });


function task1(a) {
  setTimeout(() => {
    console.log("task1 is excuted");
    a()
  }, 1000);
  
}
const task2=(b)=>{
  console.log("task2 is excuted");
  b();
}
const task3=(c)=>{
  setTimeout(() => {
    console.log("task3 is excuted ");
  }, 2000);
 
  c();
}

const task4=()=>{
  console.log("task4 is excuted");
  
}
task1(()=>{
  task2(()=>{
    task3(()=>{
      task4(()=>{
        
          console.log("all step done");
        

        
      })
      
      
    });
  });
});





