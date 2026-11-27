function getData(callback){
    setTimeout(()=>{
        callback("Data received successfully!");
    },2000);
}
getData((message)=>{
    console.log(message);
});