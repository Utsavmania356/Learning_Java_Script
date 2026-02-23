function CountVowels(str){
    let count = 0;
    for (const char of str) {
        if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u")
            count++;
    }
    console.log(count);
}

const contvow=(str)=>{
    let count = 0;
    for (const char of str) {
        if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u")
            count++;
    }
    console.log(count);
}

let numbers=["33","22","24","42"];
numbers.forEach(element => {
    console.log(element*element)
});