const travel=()=>{
    return new Promise((c,d)=>{
        setTimeout(() => {
            let trav=true;
            if(trav){
                c("i went to pg")
            }else{
                d("i din't")
            }
        }, 1000);
    })
}
function seletpg(){
    return new Promise((e,f)=>{
        setTimeout(() => {
            let sele=true;
            if(sele){
                e("i select the room ")
            }else{
                f("i didn't select room")
            }
        }, 2000);
    })
}
function pgrent(){
    return new Promise((a,b)=>{
        setTimeout(() => {
            let pg=true;
            if(pg){
                a("pg rent is paid")
            }else{
                b("pgrent is not paid");
            }
        }, 3000);
    })
}


async function result() {
    try{
        console.log("success loading.....");
        
        const result1=await travel();
        console.log(result1);

        const result2=await seletpg();
        console.log(result2);

        const result3=await pgrent();
        console.log(result3);
       
    }catch(ab){
        console.log("error");
        console.log(ab);
    }
}
result();