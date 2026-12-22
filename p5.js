// let a = 90 
// let b = 75
// let c = 60
// let d = 40
//  let marks = 30
// if(marks<=d){
//     console.log("Fail")
// }


// else if(marks >= d && marks <=c ){
//     console.log("D");

// }else if(marks >=c && marks <=b ){
//     console.log("C");

// }else if (marks >= b && marks <=a){
//     console.log("B");

// }else {
//     console.log("A");
// }



// let a = 400;
// let b = 100;

// let  year = 80

// if(year % 400 === 0 || year % 4 === 0){
//     console.log("leap year");
// }

// else{
//     console.log("not leap year")
// }



// let unit = 220
// let bill = 0; 
 
// if(unit <=100){
//     bill = unit *5
// }else if ( unit <=200){
//     bill = (100 *5) + (unit - 100) *7
// }else if ( unit <=300){
//     bill =  100*5+100*7+(unit - 200)*10
// }else{
//     bill= (100*5)+(100*7)+(100*10)+(unit - 300)*15
// }

// if(bill>2000){
//     bill+=bill*0.05
// }
//     console.log(bill)



// let a = 3
// let b = 4
// let c = 5

// if (a + b > c && a + c > b && b + c > a ){
// if(a===b && b ===c){
//     console.log ("equilateral")
// }else if (a===b || b===c|| a===c){
//     console.log("isosceles")
// }else{
//     console.log("scalene")
// }else{
// console.log("invalid traingle")     //error hai //
// }



// let username = "prashantsingh"
// let password = 123456
// let correctrusername = "prashantsingh"
// let correctpassword =123456
// if(username !== correctrusername){
//     console.log("invalid username")
// }else if(password !== correctpassword){
//     console.log("incorrect password")
// }else{
//     console.log("login succesful")
// }


// let balance = 25000
// let amount =  2000
// if(amount <=0){
//     console.log("amount positive")

// }else if (amount<500){
//     console.log("mininum withdrawal ")
// }else if ( amount > 10000){
//     console.log("maximum withdrawal")
// }else if (amount % 100 !==0){
//     console.log("multiple 100")
// }else if (amount > balance){
//     console.log("insufficient balance ")
// }else {
//     console.log("withdrawal succesful")
// }


// let salary =20000
// let experience = 0
// let bonus = 0 

// if(salary < 0 || experience < 0){
//     console.log("invalid input ")
// }else if (experience < 1){
//     bonuspercent= 0
// }else if ( experience <= 3){
// bonuspercent=5
// }else if (experience <=6){
//     bonuspercent=10
// }else if (experience<= 10){
//     bonuspercent=15
// }else {
//     bonuspercent=20
//     console.log("final salary +  finalsalary")
// }
unt=5

    
// let cart = 15000
// let membership = "gold"
// let discount = 0

// if (cart < 0){
//     console.log ("invalid input ")
// }else if (membership=== "regular" && cart>=5000){
//     discount=5

// }else if ( membership==="silver" && cart>=3000){
//     discount=10
// }else if (membership==="gold" && cart>=3000){ 
//     discount=15
// }else if (membership==="platinum" && cart>=3000){
//     discount=5 

// if(amount >=10000){   //run nahi kar raha hai//
//     discount=5
// } 

//   const finalAmount = amount - (amount * discount) / 100;
//   console.log(`Total discount: ${discount}%`);
//   console.log(`Final payable amount: ₹${finalAmount.toFixed(2)}`); 



let price =200
let age = 24
let is3d = true
let day = "sunday"



if(age < 0){
    console.log("invalid input")
}else if(age <5 ){
    console.log("final ticket price ")
}else {
    if ( age <=17) price = 200 *0.5
    else if  (age <= 59 ) price = 200
    else price = 200 * 0.7 

    if (is3d)  price += 50
    if (day === "saturday"|| day === "saturday")price+=30
    console.log(finalticketprice  + price)

}
