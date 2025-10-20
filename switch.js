// nested switch statement
// Mobile Money

console.log(" \t\t Mobile Money")
console.log("1. Send money")
console.log("2. Buy airtime")
console.log("3. Buy data")

var option = parseInt(prompt())
switch(option){
    case 1:
        console.log("\t\t Send money")
        console.log("1. Mobile user")
        console.log("2. Across Africa")
        console.log("3. To Bank")
        var option2 = parseInt(prompt())
        switch(option2){
            case 1:
                var phone = parseInt(prompt("Enter number: "))
                if(phone.lenght = 10){
                     prompt("Enter Amount: ")
                     prompt("Enter Pin: ")
                     console.log("money sent successfully")
                }else{
                       console.log("Wrong Number")
                }
                break
               

        }
        break
    case 2:
        console.log("\t\t Buy airtime")
        console.log("1. 500 ugx")
        console.log("2. 1000 ugx")
        console.log("3. 2000 ugx")
        break
    case 3:
        console.log("\t\t Buy data")
        console.log("1. 100mb for 500ugx")
        console.log("2. 200mb for 1000ugx")
        console.log("3. 300mb for 1500ugx")
        break
        
    default:
        console.log("Wrong choice")
}
