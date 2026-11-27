setTimeout(()=>{
    console.log("Executed after 2 seconds");
},2000);
let count =1;
const timer= setInterval(()=>{
    console.log("Count:",count);
    count++;
    if(count>3){
        clearInterval(timer);
    }
},1000);