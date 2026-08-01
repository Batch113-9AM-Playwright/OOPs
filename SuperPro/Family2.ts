class father
{
    name : string = "Krishna";
}
class son extends father
{
    name : string = "Mahesh Babu";

    data() : void
    {
        console.log("The Father name is : " +this.name);
        console.log("The Son name is : " +this.name);
    }
}

let K = new son();
K.data();