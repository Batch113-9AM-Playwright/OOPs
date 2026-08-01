class laxmaiah{
    lax()    {
        console.log("Hai I am Father of SnNTR")
    }
}
class SnNTR extends laxmaiah{
    sntr()    {
        console.log("Hai I am Father of HariKrishna")
    }
}
class HariKrishna extends SnNTR{
    hari(){
        console.log("Hai I am Father of JnNTR")
    }
}
class JnNTR extends HariKrishna{
    jntr()   {
        console.log("Hai I am Son of HariKrishna");  
    }
}

let J = new JnNTR();
J.lax();

let S = new SnNTR();
S.lax();

