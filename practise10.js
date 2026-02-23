let DATA="Secret Information";


class user{
    constructor(name, email){
        this.name=name;
        this.email=email;
    }
    viewdata(){
        console.log("data",DATA)
    }
}

class Admin extends user{
    constructor(name, email){
        super(name,email);

    }
    editDATA(){
        DATA="some new value";
    }
    
    
}

let student1 =("utsav","abc.com")
let student2=("Ram","def.com")

let teacher1=("Sunil", "Pk.com")

let admin1 = new Admin( "Bholu","ghi.com");