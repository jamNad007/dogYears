`
This script calculates a humans age and converts the age
from human years to dog years
`

// stores age in a variable (in my case, my age is 30 years)
const myAge = 30;

/* since a dog ages faster in it's first 10 years, we need a separate var 
    to perform the beginning stages of the dog year calculation
*/
let earlyYears = 2;

// multiple earlyYears by 10.5 to get the first 2 years in dog years, and reassign the var
earlyYears = earlyYears * 10.5

// Subracting the 2 years from myAge and storing the remaining years in a new variable
const laterYears = myAge - 2
//console.log(laterYears) // sanity check to ensure our calculation is accurate

// Adding earlyYears to laterYears to get my age in dog years
const myAgeInDogYears = earlyYears + laterYears
//console.log(myAgeInDogYears)

// variable to store my name in lower case letters
const myName = "James".toLowerCase()

// variable to store the final output string
console.log(`My name is ${myName}. I am ${myAge} years old in human years which is ${myAgeInDogYears} years old in dog years.`)


