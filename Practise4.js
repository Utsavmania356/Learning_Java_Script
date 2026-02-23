let marks = [85, 92, 78, 88, 95];
let total = 0;
for (let val of marks) {
    total += val;
    let average = total / marks.length;
    console.log(total);
    console.log("Average marks:" ,average);
}

let price=[100,200,300,400];
for(let i=0;i<price.length; i++) {
     let offer = price[i]*30/100;
     price[i]=price[i]-offer;
}
console.log("Final Price:", price);


let companies = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];
console.log("Original Array:", companies);
companies.shift();
console.log("After removing first company:", companies);
companies.splice(1, 1, "Ola");
console.log("After replacing Uber with Ola:", companies);
companies.push("Amazon");
console.log("After adding Amazon at the end:", companies);



