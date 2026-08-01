abstract class mybookorders1
{
    book1() : void
    {
        console.log("Hai I am Book1 and My name is BL Thereja and deleivered on 31st July")
    }

    abstract book2() : void;
}

class mybookorders2 extends mybookorders1
{
           book2() : void
           {
             console.log("Hai I am Book2 and My name is JB Gupta and deleivered on 1st August")
           } 
}

let H = new mybookorders2();
H.book1();
H.book2();

