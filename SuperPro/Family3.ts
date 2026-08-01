class father
{
    name : string = "Krishna";
    datapar()
    {
         console.log("The Father name is : " +this.name);
    }
}
class son extends father
{
    name : string = "Mahesh Babu";

    datachi() : void
    {
       console.log("The Son name is : " +this.name);
    }
}

let K = new son();
K.datachi();

let M = new father();
M.datapar();