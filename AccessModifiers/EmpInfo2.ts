class emp1data
{
    #emp1salary : number = 100000;  //it's pure private
    emp1()
    {
    console.log("The Emp1 Salary is : " +this.emp1salary)
    }
}

class emp2data extends emp1data
{
    emp2()
    {
        console.log("The Emp1 Salary is : " +this.emp1salary);
    }
}

let H = new emp2data();
H.emp2();



