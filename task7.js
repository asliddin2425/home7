
function checkTitle(str){
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase() === str;
}

console.log(checkTitle("Hi teacher")); 