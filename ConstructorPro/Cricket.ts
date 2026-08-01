class MumbaiTeam
{
    playername(pid : number , pname : string)
    {
        console.log("The Player ID is : " +pid)
        console.log("The Player Name is : " +pname)
    }

    playerScore(pid : number , pscore : number)
    {
        console.log("The Player ID is : " +pid)
        console.log("The Player Score is : " +pscore)
    }

    playerfood(pid : number , pfood : string)
    {
        console.log("The Player ID is : " +pid)
        console.log("The Player Food is : " +pfood)
    }
}

let H = new MumbaiTeam();

H.playername(10, "Sachin");
H.playerScore(10, 12345);
H.playerfood(10, "Biryani");

