function calculate(a,b,callback) {
    let result = a+b;
    callback(result);   
}
function displayResult(result){
    console.log("Sum=",result);
}
calculate(30,50,displayResult);