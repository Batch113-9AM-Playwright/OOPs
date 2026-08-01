class lion
{
        role() : void
        {
            console.log("Hai I am King of the Forest")
        }

}

class cub extends lion
{

      role() : void
        {
            console.log("Hai I am Prince of the Forest")
            super.role();
        }
}

let C = new cub();
C.role();

