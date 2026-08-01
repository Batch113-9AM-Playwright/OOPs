class father
{
    fathername : string = "Krishna";
}
class son extends father
{
    sonname : string = "Mahesh Babu";

    data() : void
    {
        console.log("The Father name is : " +this.fathername);
        console.log("The Son name is : " +this.sonname);
    }
}

let K = new son();
K.data();