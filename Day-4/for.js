// nested loop
for(let i=1;i<=10;i++)
{
    console.log("Number is:-",i);

    for(let j=1;j<=10;j++)
    {
        console.log(i, "*",j,"=",i*j);
    }
}

let name=["Manthan","Samar","Patel"]

for(let i=0;i<name.length;i++)
{
    console.log(name[i])
}


//break
for (let i=1;i<=10;i++)
{
    if(i==5)
    {
        console.log("Detected")
        break
    }
    console.log(i)
}

//continue
for (let i=1;i<=10;i++)
{
    if(i==5)
    {
        console.log("5 is Detected")
        continue
    }
    console.log(i)
}