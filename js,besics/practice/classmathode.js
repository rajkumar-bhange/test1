// class name{
//     constructor (name,age){
// this.name=name;
// this.age=age;

//     }
//     greet(){
//         console.log(`Hi im ${this.name} and im ${this.age} year old`);
        
//     }
// }
// const op=new name("raj",25)
// op.greet();

// class rectangle{
//     constructor(length,width){
//         this.length=length;
//         this.width=width;

//     }
//     area(){
//         return this.length*this.width;
//     }
//     perimeter(){
//         return 2*(this.length+this.width);
//     }
// }
// const op=new rectangle(10,5);
// console.log("area:",op.area());
// console.log("perimeter:",op.perimeter());


class baik{
    constructor(color,modle,price){
        this.color=color;
        this.modle=modle;
        this.price=price;

    }
    result(){
        return(`my baik color: ${this.color}\nmodle is: ${this.modle}\nprice is: ${this.price}`);
    }
}
const op=new baik("red","KTM","2.0L");
console.log(op.result());









