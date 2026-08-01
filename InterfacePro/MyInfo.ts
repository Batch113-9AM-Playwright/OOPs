interface interface3
{
    m3() : void;
}
interface interface2
{
    m2() : void;
}
interface interface1  
{
    m1() : void;
}

class concreteClass implements interface1,interface2, interface3
{
        m1() : void
        {
            console.log("Hai I am M1 Method from interface1 Implemented in Concrete Class")
        }

        m2() : void
        {
            console.log("Hai I am M2 Method from interface2 Implemented in Concrete Class")
        }

        m3() : void
        {
            console.log("Hai I am M3 Method from interface3 Implemented in Concrete Class")
        }


}

let R = new concreteClass();
R.m1();
R.m2();
R.m3();