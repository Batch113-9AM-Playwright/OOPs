class cow 
{
    color()
    {
        console.log("COW --> Hai I am PURE WHITE in Color")
    }
}

class calf extends cow
{
    color()
    {
        console.log("CALF --> Hai I am Light Brown in Color")
    }
    characters()
    {
        this.color()
        super.color()   //calls the parent method
    }
}

let H = new calf();
H.characters();
