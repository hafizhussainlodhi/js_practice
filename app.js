//🟢 Chapter 32 – Getting the current date and time

console.log("--- Chapter 31 – Getting the current date and time --- ");
// step 1. Date Object kya hota hai?
//Is object ke andar current date aur time hota hai.
//Lekin ye information aapke computer ki date & time settings par depend karti hai

var rightNow = new Date();
console.log(rightNow + "<br>");

//Step 2: Date object ko String me badalna

var dataString = rightNow.toString();
console.log(rightNow + "<br>");


//Step 3: Date ke chhote-chhote pieces nikalna
var date = rightNow.getDate();
var month = rightNow.getMonth() + 1; //month 0 se start hot
var year = rightNow.getFullYear();
var final = date + "-" + month + "-" + year;
console.log(final);

//Step 4: Number ko Day Name me badalna
var dayNames = ["sunday", "Monday", "Tuesday", "Wednesday", "Friday", "saturday"];
var now = new Date();
var theDay = now.getDay();
var Ans = dayNames[theDay];

console.log("Today is "+Ans); // Example output: "Tuesday"

//Exercise 5 : User ko ek friendly message do jisme din ka naam ho.
var dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
var now = new Date();
var today = dayNames[now.getDay()];
// alert("Today is " + today);

//🟢 Chapter 32 – Extracting Parts of Date and Time

console.log("--- Chapter 32 – Extracting Parts of Date and Time ---");
//1. Month ka number
var now = new Date();
var theMonth = now .getMonth().toString();
console.log("Month is " + theMonth);

//2. Date of Month
var now = new Date();
var theMonth = now .getDate().toString();
console.log("Date is " + theMonth);

//3. Year
var now = new Date();
var theMonth = now .getFullYear().toString();
console.log("year is " + theMonth);

//4. Hour
var now = new Date();
var theMonth = now .getHours().toString();
console.log("Hour is " + theMonth);

//5. Minutes
var now = new Date();
var theMonth = now .getMinutes().toString();
console.log("Minutes is " + theMonth);

//6. Seconds
var now = new Date();
var theMonth = now .getSeconds().toString();
console.log("Seconds is " + theMonth);

//7. Milliseconds
var now = new Date();
var theMonth = now .getMilliseconds().toString();
console.log("Seconds is " + theMonth);

//8. Time Since 1970
var now = new Date();
var theMonth = now .getTime().toString();
console.log("Seconds is " + theMonth);

//🟢 Chapter 33 – Specifying a Date and Time
console.log("--- Chapter 33 – Specifying a Date and Time ---");

//1. Aaj ki Date lena
var now = new Date();
var date = now.getDate();
console.log("Today's date is " + date);

//2. Future Date specify karna
var now = new Date("June 30, 2035");
console.log(now);

//practice 2

// User se input lena
var dob = prompt("Apni date of birth likho (format: DD-MM-YYYY)");

// User input ko split karna
var parts = dob.split("-");  // ["20", "12", "2008"]

var day = parseInt(parts[0]);   // 20
var month = parseInt(parts[1]) - 1; // 12 - 1 = 11 (December) [kyunke JS me 0=Jan hota hai]
var year = parseInt(parts[2]);  // 2008

// Date object banana
var birthDate = new Date(year, month, day);

// Din ke names array
var dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// Day nikalna
var dayName = dayNames[birthDate.getDay()];

// Result show karna
alert("Aap " + dayName + " ko peda huwe the!");




var dob = prompt("Apni date of birth likho (format: DD-MM-YYYY)");
var part = dob.split("-");

var day = parseInt(part[0]);
var month = parseInt(part[1]) - 1; 
var year = parseInt(part[2]);

var now = new Date(year, month, day);
var dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
var dayName = dayNames[now.getDay()];

alert("Aap " + dayName + " ko pedha howe");

