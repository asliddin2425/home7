afterNYears({
  "Joel" : 32,
  "Fred" : 44,
  "Reginald" : 65,
  "Susan" : 33,
  "Julian" : 13
},)

function afterNYears(ages, n) {
  let newAges = {};
  for (let person in ages) {
    newAges[person] = ages[person] + n;
  }
  return newAges;
}
let n = 10;
console.log(afterNYears({
  "Joel" : 32,
  "Fred" : 44,
  "Reginald" : 65,
  "Susan" : 33,
  "Julian" : 13
}, n))