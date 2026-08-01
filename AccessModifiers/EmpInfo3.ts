class emp1data
{
    protected instaId : string = "Learn_Playwright";  
    emp1()
    {
    console.log("The Emp1 Salary is : " +this.instaId)
    }
}

class emp2data extends emp1data
{
    emp2()
    {
        console.log("The Emp1 Instrgram ID is : " +this.instaId);
    }
}

let H = new emp2data();
H.emp2();



