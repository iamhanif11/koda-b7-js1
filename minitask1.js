const who = {
    am : {
        i : "M. Hanif Irfan"
    }
}

console.log(who.am.i);

const hello = {
    world : "Hello World"
}

console.log(hello.world)

const obj= {
    str : ["aa", ["bb", "cc", ["dd", "ee", "ff", {
        koda : [{
            tech : {
                "academy" : "Koda Tech Academy"
            }
        }]
    }  ] ]]
}

console.log(obj.str[1][2][3].koda[0].tech["academy"])

const my=[{
    very:{
        "best":["aa",{
            "sport":{
                is : "Football"
            }
        }]
    }
}]

console.log(my[0].very["best"][1].sport.is)
