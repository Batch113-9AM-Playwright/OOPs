class MumbaiTeam
{
    pid : number;
    constructor(playerid : number)  //10
    {
        this.pid = playerid;     //playerid of 10 stored to this.pid
    }

    playername(pname : string)
    {
        console.log("The Player ID is : " + this.pid)
        console.log("The Player Name is : " +pname)
    }

    playerScore(pscore : number)
    {
        console.log("The Player ID is : " + this.pid)
        console.log("The Player Score is : " +pscore)
    }

    playerfood(pfood : string)
    {
        console.log("The Player ID is : " + this.pid)
        console.log("The Player Food is : " +pfood)
    }
}

let H = new MumbaiTeam(10);

H.playername("Sachin");
H.playerScore(12345);
H.playerfood("Biryani");

