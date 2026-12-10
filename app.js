const ansDisplay=document.getElementById("answer");
const expDisplay=document.getElementById("expression");
expDisplay.textContent="";
ansDisplay.textContent=0;
let exp="";
let ans=0;
const numBut=document.querySelectorAll(".numbers");
const opBut=document.querySelectorAll(".symbols");
numBut.forEach(i=>{
    i.addEventListener("click",function(){
        exp+=i.textContent;
        expDisplay.textContent=exp;
    })
})
opBut.forEach(i=>{
    i.addEventListener("click",function(){
        let op=i.textContent;
        exp+=op;
        expDisplay.textContent=exp;
    })
})
const decBut=document.getElementById("decimal");
decBut.addEventListener("click",function(){
    exp+=".";
    expDisplay.textContent=exp;
})
const clear=document.getElementById("clear");
clear.addEventListener("click",function(){
    exp="";
    expDisplay.textContent="";
    ansDisplay.textContent=0;
})
const del=document.getElementById("delete");
del.addEventListener("click",function(){
    exp=exp.slice(0,-1);
    expDisplay.textContent=exp;
})
function evaluate(exp){
    let operators=exp.match(/[+\-*\/]/g)||[];
    let num=exp.split(/[+\-*/]/).map(Number);
    if(operators.length>=num.length){
        return "error";s
    }
    for(let i=0;i<operators.length;i++){
        if(operators[i]==='/'||operators[i]==='*'){
            let a=num[i];
            let b=num[i+1];
            let result=operators[i]==="*"?a*b:a/b;
            operators.splice(i,1);
            num.splice(i,2,result);
            i--;
        }
    }
    let total=num[0];
    for(let i=0;i<operators.length;i++){
        if(operators[i]==='+'){
            total+=num[i+1];
        }
        else if(operators[i]==='-'){
            total-=num[i+1];
        }
    }
    return total;
}
const genSol=document.getElementById("equalto");
genSol.addEventListener("click",function(){
    try{
        ans=evaluate(exp);
        ansDisplay.textContent=ans;
    }
    catch{
        ansDisplay.textContent="error";
    }
})