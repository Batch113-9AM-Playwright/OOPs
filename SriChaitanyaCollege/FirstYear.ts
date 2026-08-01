class MPC
{
        arjun() : void
        {
            console.log("Arjun Age is 23");
            console.log("Arjun Stdid is 1234");
        }

        D : string = "Duster" ;   //instance variable

        sailaja() : void
        {
            console.log("Silaga Marks are 98");
            console.log("Sailaga Attendance is 94.5%");
        }
}

let A = new MPC();
console.log(A.D);   //accessing instance using object reference A
A.arjun();     //calling method using object reference A


