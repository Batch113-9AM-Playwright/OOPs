class pendetails
{
    penmaterial()
    {
        console.log("I want the pen with PLASTIC MATERIAL")
    }
}
class pencost
{
    penbuy()
    {
        console.log("The Cost of the PEN is 50 rs")
    }
    pendata()
    {
        let P = new pendetails();
        P.penmaterial();    //another class method
        this.penbuy();   //same class method
    }
}

let C = new pencost();
C.pendata();


