exports.even = function (num) 
{
    if (num % 2 == 0) {
        console.log(num + " is an Even Number");
    } else {
        console.log(num + " is not an Even Number");
    }
};


// Function to check odd number
exports.odd = function (num) {
    if (num % 2 != 0) {
        console.log(num + " is an Odd Number");
    } else {
        console.log(num + " is not an Odd Number");
    }
};
