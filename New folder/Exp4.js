function Calculate()
{
    let n=document.getElementById("n").value;
    let Total=0;
    for(let i=1;i<=n;i++)
    {
        let Marks=parseFloat(prompt("Enter the marks of subject "+i));
        Total+=Marks;
    }
    let avrage=Total/n;
    let grade;
    let result;
    if(avrage>=90)
        grade="A+";
    else if(avrage>=75)
        grade="A";
    else if(avrage>=75)
        grade="B";
    else if(avrage>=75)
        grade="C";
    else if(avrage>=75)
        grade="F";
    if(avrage>=40)
        result="pass";
    else
        result="fail";
    document.getElementById("result").innerHTML="Total="+total+"\n"
}



































