// question 01 - declare username
var username;

// question 02 - declare my name
var myName = "Your Full Name";

// question 03 - hello world
function questionThree() {
    var message = "Hello World";
    alert(message);
}

// question 04 - student bio data
function questionFour() {
    var studentName = "Jhone Doe";
    var studentAge = "15 years old";
    var studentCourse = "Certified Mobile Application Development";
    alert(studentName);
    alert(studentAge);
    alert(studentCourse);
}

// question 05 - pizza pattern
function questionFive() {
    var pizza = "PIZZA";
    alert(
        pizza + "\n" +
        pizza.substring(0, 4) + "\n" +
        pizza.substring(0, 3) + "\n" +
        pizza.substring(0, 2) + "\n" +
        pizza.substring(0, 1)
    );
}

// question 06 - email address
function questionSix() {
    var email = "example@example.com";
    alert("My email address is " + email);
}

// question 07 - book name
function questionSeven() {
    var book = "A smarter way to learn JavaScript";
    alert("I am trying to learn from the Book " + book);
}

// question 08 - display html through javascript
function questionEight() {
    document.write("Yah! I can write HTML content through JavaScript");
}

// question 09 - special string
function questionNine() {
    var specialString = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";
    alert(specialString);
    document.write(specialString);
}
