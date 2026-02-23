class ToyotaCar{

    constructor(){
        console.log("creating new objects")
    }
    start(){
        console.log("start")
    }

    stop(){
        console.log("stop")
    }
    setBrand(brand){
        this.brand=brand;
    }
}

let fortuner= new ToyotaCar();
fortuner.setBrand("Toyota")
let lexus= new ToyotaCar();
lexus.setBrand("lexus")


