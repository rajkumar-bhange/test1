// let a=[1,2,3,4,5]
//let b=[11,12,13,14,15]
// for(let b of a){
// console.log(b)

// }
// let push=a.push(6)
// console.log(a)
// let shift=a.shift(1,2)
// console.log(a)

// console.log(a.length)
// let concat=a.concat(b)
// console.log(concat)

//console.log(a.slice(1))
// 

const result= ()=>{
    let arr=[10,20,30,40,50];
   
    arr.push(60);
    console.log(arr);
     
    arr.pop()
    console.log(arr);

    arr.shift();
    console.log(arr);
    arr.unshift("40");
    console.log(arr);
    
   let num=arr.slice(1,3);
   console.log(num);
   
    let num1 =arr.splice(2,3);
    console.log("splice",num1);

     let b=[1,2,3,4,5,6];
    let number=b.includes(3)
    console.log(number);

    let con=arr.concat(b);
    console.log(con);

    let fruits=["banana","apple","orange"];
    let name=fruits.sort();
    console.log(name);

    let ab=[9,8,7,6,5,4,3,2,1];
    console.log((ab.reverse()));

    let nm=[10,20,10,10,30,40];
    console.log(nm.indexOf(20));
    console.log(nm.lastIndexOf(10));
    
    
    
    
    
    
    

    
    
    
}
result();
 
    




