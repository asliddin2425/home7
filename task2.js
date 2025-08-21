
    const myObject =({
  D: 1,
  B: 2,
  C: 3
}) 
    function objectToArray(myObject) {
        const array = Object.entries(myObject);
        return array;
    }
    const Array = objectToArray(myObject);
    console.log(Array);

