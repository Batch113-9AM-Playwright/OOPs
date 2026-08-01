

class ATMData
{
    #userpin;
    #useramount;
    #username;
    constructor(up : number, ua : number , un : string)
    {
        this.#userpin = up;
        this.#useramount = ua;
        this.#username = un;
    }
    setpin(userp : number)
    {
        this.#userpin = userp;   //here userp of 1167 stores into this.#userpin
    }
   getpin()
    {
        return  this.#userpin;
    }
}

let C = new ATMData(1167 , 12600, "Indu");
C.setpin(1167);
console.log(C.getpin());