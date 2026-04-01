class student
{
    constructor(name,year)
    {
        this.name=name
        this.year=year
    }
    age()
    {
        var d=new Date();
        return d.getFullYear()-this.year;
    }  
}
obj1=new student("Anan", 2013)
obj2=new student("Ben", 2012)
document.write("Student name: ",obj1.name+"<br>")
document.write("Student year: ",obj1.year+"<br>")
document.write("Student age: ",obj1.age()+"<hr>")
document.write("Student name: ",obj2.name+"<br>")
document.write("Student year: ",obj2.year+"<br>")
document.write("Student age: ",obj2.age()+"<hr>")
class employee extends student
{

}
em1=new employee("Bob", 1814)
document.write("Employee name: ",em1.name+"<br>")
document.write("Employee age: ",em1.age()+"<hr>")
class demo
{
    constructor(name)
    {
        this.studentname = name;
    }
    static hello()
    {
        return "Hello!!!!";

    }
    static welcome(x)
    {
        return "welcome " + x.studentname;

    }  
}
myname = new demo("Carol");
document.getElementById("hello").innerHTML = demo.hello();
document.getElementById("welcome").innerHTML = demo.welcome(myname);