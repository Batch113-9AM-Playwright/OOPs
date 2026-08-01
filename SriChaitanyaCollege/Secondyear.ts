class MPC
{
        arjun() : void
        {
            let marks : number = 61;  //local variable
            console.log("Arjun Got : " +marks)
        }

        D : string = "Duster" ;   //instance variable

        sailaja() : void
        {
            let marks : number = 49;   //local variable
            console.log("The Marks obtained by Sailaja : "  +marks)
        }
}

let A = new MPC();
console.log(A.D);   //accessing instance using object reference A
A.arjun();
A.sailaja();



