// //print only odd number from an array
// const str=()=>{
// let a=[1,2,3,4,5,6,7];
// n=a.length;
// for(let i=0; i<n;i++){
//     if(a[i] %2 !==0){
//         console.log(a[i]);
        
//     }
    
// }
// }
// str();


// // find the sum of all number in an array
// let b=[1,2,3,4,5,6]
// let sum=0;
// n=b.length;
// for(let i=0; i<n; i++){
//     sum=sum+b[i];
    
    
// }
// console.log(sum);


// //find the maximum number in an array
// let c=[10,20,15,9,25]
// let max=0;
// for(let i=0; i<c.length; i++){
//     if(c[i]>max){
//         max=c[i]; // know find the second maximum value

//     }
// }
// console.log(max);

// //reverse an array
// let d=[1,2,3,4,5,6]
// let reverse=[];
// for(let i=d.length-1; i>=0; i--){
//     reverse.push(d[i])
// }
// console.log(reverse);


// //count how many times  a value appears in an array

// let f=[1,2,2,3,2,4,4,3,5]
// let count=0;
// let value=4;
// for(let i=0; i<f.length; i++){
// if(f[i]===value){
//     count++;
// }
// }
// console.log(value+"value"+count+"times")

// //reverse a string

// let g="rajkumar";
// let reversed="";
// n=g.length-1;
// for(let i=n; i>=0;i--){
//     reversed=reversed+g[i];

// }
// console.log("reverce string  ==",reversed);

// let c = "chennai city central";
// let result = "";
// r=c.length;
// for (let i = 0; i < r; i++) {
//   if (c[i] === 'c') {
//     result =result+ c[i].toUpperCase();  // ita an a Convert 'c' to 'C'
//   } else {
//    result =result+ c[i];
//   }
// }
// console.log(c);
// console.log(result);

// find the second maximum number in an array
// let arr = [10, 20, 5, 8, 30];
// let max = -Infinity;
// let secondMax = -Infinity;
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] > max) {
//     secondMax = max;
//     max = arr[i];
//   } else if (arr[i] > secondMax && arr[i] !== max) {
//     secondMax = arr[i];
//   }
// }
// console.log("Maximum number:", max);
// console.log("Second maximum number:", secondMax);


// /find the maximum number in an array
// let c=[10,20,15,9,25]
// let max=0;
// for(let i=0; i<c.length; i++){
//     if(c[i]>max){
//         max=c[i]; //


//console.log(result);  

//
// let g="india is best";
// let reversed="";
// n=g.length-1;
// for(let i=n; i>=0;i--){
//     reversed=reversed+g[i];

// }
// console.log("reverce string  ==",reversed);

let arr=[10,20,30,40,50]
let max=0;
let secondMax=0;
for(let i=0; i<arr.length; i++){
  if(arr[i]>max){
    secondMax=max;
     max = arr[i];
  } else if (arr[i] > secondMax && arr[i] !== max) {
    secondMax = arr[i];


   }
}
console.log("Maximum number:", max);
console.log("Second maximum number:", secondMax);






