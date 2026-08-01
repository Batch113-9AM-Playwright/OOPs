

class Animals
{
   
    cow : string = "Eats Grass";    //non-static / instance variable
    static snake : string = "Bites";  //static variable

    static animalhabit()
    {
         console.log("Static Method ---> The Cow Non-Static is : " +this.cow);
        console.log("Static Method ---> The Snake Static is : " +this.snake);
    }
    animalcolor()     //non-static method
    {
        console.log("Non-Static Method ---> The Cow Non-Static is : " +this.cow);
        console.log("Non-Static Method ---> The Snake Static is : " +this.snake);
    }

}

let K = new Animals();
K.animalcolor();   //we are calling non-static method with object reference
console.log(K.cow); //we are accessing instance variable with objet reference
console.log(Animals.snake);   //we are acessing static variable with classname
Animals.animalhabit();

