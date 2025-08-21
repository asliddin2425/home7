let users = [
  { name: "John", email: "john@example.com" },
  { name: "Jason", email: "jason@example.com" },
  { name: "Jeremy", email: "jeremy@example.com" },
  { name: "Jacob", email: "jacob@example.com" }
]
function userNames(array){
    let names= [];
    for (let{name} of array){
        names.push(name);

    }   
    return names; 
}
console.log(userNames(users));
