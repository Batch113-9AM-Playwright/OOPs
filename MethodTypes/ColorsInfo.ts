

class Colors
{

    static yellow()
    {
        console.log("Hai I am Static Yellow Method")
        this.blue();
    }

    brown()
    {
        console.log("Hai I am Non-Static Brown Method")
    }

    static blue()
    {
        console.log("Hai I am Static Blue Method")
        //this.brown();  //TypeError: this.brown is not a function--> non-static method not into static method
    }

    orange()
    {
        console.log("Hai I am Non-Static Orange Method")
        this.brown();
       // this.blue();   //TypeError: this.blue is not a function --> static method not into nonstatic method
    }
}

let C = new Colors();
C.orange();
Colors.yellow();
