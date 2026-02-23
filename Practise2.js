for(let num=0;num<=100;num++){
    if(num%2==0){
        console.log(num);
    }
}

let gamenum =("25")
 let usernum = prompt("enter an number:");
while(usernum!=gamenum){
    console.log("Wrong number, try again!");
    usernum=prompt("Guess Again:");
}
console.log("Congratulations! You guessed the number."); 