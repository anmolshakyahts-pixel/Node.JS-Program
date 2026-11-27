function downloadFile(callback){
    console.log("File download started");
    setTimeout(function(){
        let message ="File downloaded successfully!";
        callback(message);
    },3000);
}
function showMessage(message){
    console.log(message);
}
downloadFile(showMessage);
console.log("you can perform other tasks meanwhile");