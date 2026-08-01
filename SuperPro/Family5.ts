class father
{
    name : string = "Krishna";
    constructor()
    {
        console.log("Father constructor name is : " +this.name);
    }
}
class son extends father
{
    name : string = "Mahesh Babu";
    data() : void
    {
      console.log("The Son name is : " +this.name);
    }
    constructor()
    {
        super();   //super calls the parent constrcutor
        console.log("Hai");
    }
}

let K = new son();
K.data();

