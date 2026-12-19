"use strict";
/*Calendar logic starts here*/
/* Set the date displayed in the calendar */
var thisDay = new Date();

/* Write the calendar to the element with the id 'calendar' */
document.getElementById("calendar").innerHTML = createCalendar(thisDay);

/* Function to generate the calendar table */
function createCalendar(calDate) {
   var calendarHTML = "<table id='calendar_table'>";
   calendarHTML += calCaption(calDate);
   calendarHTML += calWeekdayRow();
   calendarHTML += calDays(calDate);
   calendarHTML += "</table>";
   return calendarHTML;
}

/* Function to write the calendar caption */
function calCaption(calDate) {
   // monthName array contains the list of month names
   var monthName = ["January", "February", "March", "April",
                  "May", "June", "July", "August", "September",
                  "October", "November", "December"];
   
   // Determine the current month
   var thisMonth = calDate.getMonth();
   
   // Determine the current year
   var thisYear = calDate.getFullYear();
   
   // Write the caption
   return "<caption>" + monthName[thisMonth] + " " + thisYear + "</caption>";
}


/* Function to write a table row of weekday abbreviations */
function calWeekdayRow() {

    // Array of weekday abbreviations
    var dayName = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
    var rowHTML = "<tr>";
    
    // Loop through the dayName array
    for (var i = 0; i < dayName.length; i++) {
        rowHTML += "<th class='calendar_weekdays'>" + dayName[i] + "</th>";
    }
    
    rowHTML += "</tr>";
    return rowHTML;
}

/* Function to calculate the number of days in the month */
function daysInMonth(calDate) {

    // Array of days in each month
    var dayCount = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    // Extract the four digit year and month value
    var thisYear = calDate.getFullYear();
    var thisMonth = calDate.getMonth();
   
   if (thisYear % 4 === 0){
      if  ((thisYear % 100 != 0) || (thisYear % 400 === 0 )) {
         dayCount[1] = 29;
      }
   }
    // Return the number of days for the current month
    return dayCount[thisMonth];
}

/* Function to write table rows for each day of the month */
function calDays(calDate) {

    // Determine the starting day of the month
    var day = new Date(calDate.getFullYear(),
                       calDate.getMonth(), 1);
    var weekDay = day.getDay();

    // Write blank cells preceding the starting day
    var htmlCode = "<tr>";
    for (var i = 0; i < weekDay; i++) {
        htmlCode += "<td></td>";
    }
  // Write cells for each day of the month
   var totalDays = daysInMonth(calDate);

   var highlightDay = calDate.getDate();
   for (var i = 1; i <= totalDays; i++) {
       day.setDate(i);
       weekDay = day.getDay();

       if (weekDay === 0) htmlCode += "<tr>";
      if(i === highlightDay) {
         htmlCode += "<td class = 'calendar_dates' id = 'calendar_today'>" + i + dayEvent[i] + "</td>";
      } else{
       htmlCode += "<td class='calendar_dates'>" + i + dayEvent[i] + "</td>";
      }
       if (weekDay === 6) htmlCode += "</tr>";
   }
   return htmlCode;
}
/*Slideshow logic starts here*/
var imgArray = new Array(4);
var index = 0;
function doBack() {
    if (index > 0) {
        index--;
        document.slideshow.src = imgArray[index].src;
    }
    return;
}
function doNext() {
    if (index < 3) {
        index++;
        document.slideshow.src = imgArray[index].src;
    }
    return;
}

function startup() {
    imgArray[0] = new Image();
    imgArray[0].src = "images/gym-interior.jpg";
    imgArray[1] = new Image();
    imgArray[1].src = "images/cardio-unsplash.jpg";
    imgArray[2] = new Image();
    imgArray[2].src = "images/weights-unsplash.jpg";
    imgArray[3] = new Image();
    imgArray[3].src = "images/hiit-unsplash.jpg";
    return;
}


/* Form Validation starts here */

function doClear() {
    
    document.Form.fullname.value = "";
    document.Form.email.value = "";
    document.Form.phone.value = "";
    document.Form.age.value = "";
    document.Form.startDate.value = "";
    document.Form.goals.value = "";
    document.Form.experience.value = "";
    document.Form.contactMethod.value = "";
    
    document.Form.terms.checked = false;
    
    var errors = document.getElementsByClassName("error-message");
    
    for (var i = 0; i < errors.length; i++) {
        errors[i].innerHTML = "";
    }
    
    document.getElementById("successMessage").innerHTML = "";
    
    return;
}


function doSubmit(event) {
    
    event.preventDefault();
    
    // Clear any error messages
    var errors = document.getElementsByClassName("error-message");
    
    for (var i = 0; i < errors.length; i++) {
        errors[i].innerHTML = "";
    }
    
    document.getElementById("successMessage").innerHTML = "";
    
    // Run all validation functions
    var textValid = validateText();
    var selectValid = validateSelect();
    var termsValid = validateTerms();
    
    if (textValid == false || selectValid == false || termsValid == false) {
        return false;
    }
    
    document.getElementById("successMessage").innerHTML =
        "Welcome to Performance Gym!";
    /* we could them use the fact that everything is validated to redirects the the payment page*/
    
    return false;
}


// Check whether a character is a digit
function isDigit(character) {

    if (character >= "0" && character <= "9") {
        return true;
    }
    else {
        return false;
    }
}


// Validate personal information and membership details
function validateText() {
    
    var valid = true;
    
    // Full name
    var customer = document.Form.fullname.value;
    
    if (customer.length < 2) {
        document.getElementById("fullnameError").innerHTML =
            "Please enter your full name (at least 2 characters).";
        valid = false;
    }
    
    // Email
    var address = document.Form.email.value;
    
    if (address == "") {
        document.getElementById("emailError").innerHTML =
            "Please enter your email address.";
        valid = false;
    }
    else if (address.indexOf("@") == -1) {  /*-1 means not found*/
        document.getElementById("emailError").innerHTML =
            "Email must contain an @ symbol.";
        valid = false;
    }
    else if (address.indexOf("@") != address.lastIndexOf("@")) {
        document.getElementById("emailError").innerHTML =
            "Email must contain only one @ symbol.";
        valid = false;
    }
    else if (address.indexOf("@") == 0) {
        document.getElementById("emailError").innerHTML =
            "Please enter a name before the @ symbol.";
        valid = false;
    }
    else if (address.indexOf(".") == -1 ||
             address.lastIndexOf(".") < address.indexOf("@") + 2 ||
             address.lastIndexOf(".") >= address.length - 2) {
        document.getElementById("emailError").innerHTML =
            "Please enter a valid email address.";
        valid = false;
    }
    else if (address.indexOf(" ") != -1) {
        document.getElementById("emailError").innerHTML =
            "Email cannot contain spaces.";
        valid = false;
    }
    
    // Phone number
    var phone = document.Form.phone.value;
    var phoneValid = false;
    
    if (phone == "") {
        document.getElementById("phoneError").innerHTML =
            "Please enter your phone number.";
        valid = false;
    }
    
    // Format: 555-123-4567
    else if (phone.length == 12 &&
         phone.charAt(3) == "-" &&
         phone.charAt(7) == "-" &&
         phone.charAt(0) >= "0" && phone.charAt(0) <= "9" &&
         phone.charAt(1) >= "0" && phone.charAt(1) <= "9" &&
         phone.charAt(2) >= "0" && phone.charAt(2) <= "9" &&
         phone.charAt(4) >= "0" && phone.charAt(4) <= "9" &&
         phone.charAt(5) >= "0" && phone.charAt(5) <= "9" &&
         phone.charAt(6) >= "0" && phone.charAt(6) <= "9" &&
         phone.charAt(8) >= "0" && phone.charAt(8) <= "9" &&
         phone.charAt(9) >= "0" && phone.charAt(9) <= "9" &&
         phone.charAt(10) >= "0" && phone.charAt(10) <= "9" &&
         phone.charAt(11) >= "0" && phone.charAt(11) <= "9") {
        phoneValid = true;
}

// Format: (555) 123-4567
else if (phone.length == 14 &&
         phone.charAt(0) == "(" &&
         phone.charAt(4) == ")" &&
         phone.charAt(5) == " " &&
         phone.charAt(9) == "-" &&
         phone.charAt(1) >= "0" && phone.charAt(1) <= "9" &&
         phone.charAt(2) >= "0" && phone.charAt(2) <= "9" &&
         phone.charAt(3) >= "0" && phone.charAt(3) <= "9" &&
         phone.charAt(6) >= "0" && phone.charAt(6) <= "9" &&
         phone.charAt(7) >= "0" && phone.charAt(7) <= "9" &&
         phone.charAt(8) >= "0" && phone.charAt(8) <= "9" &&
         phone.charAt(10) >= "0" && phone.charAt(10) <= "9" &&
         phone.charAt(11) >= "0" && phone.charAt(11) <= "9" &&
         phone.charAt(12) >= "0" && phone.charAt(12) <= "9" &&
         phone.charAt(13) >= "0" && phone.charAt(13) <= "9") {

    phoneValid = true;
}

if (phone != "" && phoneValid == false) {
    document.getElementById("phoneError").innerHTML =
        "Enter a valid phone number 555-123-4567 or (555) 123-4567.";
    valid = false;
}
    
    
    // Age
    var age = document.Form.age.value;
    
    if (age == "") {
        document.getElementById("ageError").innerHTML =
            "Please enter your age.";
        valid = false;
    }
    else if (Number(age) < 16 || Number(age) > 99) {
        document.getElementById("ageError").innerHTML =
            "Age must be between 16 and 99.";
        valid = false;
    }
    
    // Preferred start date
    var startDate = document.Form.startDate.value;
    
    if (startDate == "") {
        document.getElementById("startDateError").innerHTML =
            "Please select a preferred start date.";
        valid = false;
    }
    
    // Fitness goals
    var goals = document.Form.goals.value;
    
    if (goals.length < 10) {
        document.getElementById("goalsError").innerHTML =
            "Please enter at least 10 characters describing your fitness goals.";
        valid = false;
    }
    
    return valid;
}


// Validate dropdown menus
function validateSelect() {
    
    var valid = true;
    
    if (document.Form.experience.value == "") {
        document.getElementById("experienceError").innerHTML =
            "Please select your fitness experience.";
        valid = false;
    }
    
    if (document.Form.contactMethod.value == "") {
        document.getElementById("contactMethodError").innerHTML =
            "Please select your preferred contact method.";
        valid = false;
    }
    
    return valid;
}


// Validate Terms checkbox
function validateTerms() {
    
    if (document.Form.terms.checked == false) {
        document.getElementById("termsError").innerHTML =
            "You must agree to the membership terms.";
        return false;
    }
    
    return true;
}
