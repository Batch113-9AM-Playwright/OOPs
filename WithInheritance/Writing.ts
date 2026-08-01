class pendetails
{
    penmaterial()
    {
        console.log("I want the pen with PLASTIC MATERIAL")
    }

    K : string = "King"
}
class pencost  extends pendetails   //childclass extends parentclass
{
    penbuy()
    {
        console.log("The Cost of the PEN is 50 rs")
    }

    Q: string = "Queen";
}

let C = new pencost();   //child(pencost) object reference
C.penmaterial();
C.penbuy();
console.log(C.K)
console.log(C.Q)

let P = new pendetails();
console.log(P.K)
//console.log(P.Q)  --> undefined



