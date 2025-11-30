// 1
const result = 5 + 5 + Number('5');
console.log('task 1 -', result, typeof result);

// 2
const email = "justatastemail@mail.com";
const emailAt = email.includes("@");
const emailLength = email.length;
console.log("task 2 -" ,emailAt, emailLength)

// 3
const my = "My"
const namee = "name"
const is = "is"
const fullName = `${my} ${namee} ${is} ` + 'Viktor';
console.log(fullName)

// 4
const userName = prompt('Enter your name');
const payment = prompt('Enter your payment');
const fullMessage = `Дякуємо, ${userName}! До сплати ${payment} гривень`;
const alertMessage = alert(fullMessage);
console.log(alertMessage)
