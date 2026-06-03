// // Website Load Message
// window.onload = function () {
//     console.log("Student Hub Loaded Successfully");
// };

// // Channel Page
// function showChannel() {
//     alert("Channel Section Opened");
//     // window.location.href = "channel.html";
// }

// // Teacher Page
// function showTeacher() {
//     alert("Teacher Section Opened");
//     // window.location.href = "teacher.html";
// }

// // Search Function
// function searchData() {

//     let searchText =
//     document.getElementById("searchInput").value;

//     if (searchText === "") {
//         alert("Please enter something to search");
//         return;
//     }

//     alert("Searching for: " + searchText);
// }

// // Logo Click
// function goHome() {
//     alert("Welcome to Student Hub");
//     // window.location.href = "index.html";
// }

// // Footer Message
// function footerMessage() {
//     alert("Thank you for visiting Student Hub");
// }
function showChannel(){
    window.location.href = "channel.html";
}
function showTeacher(){
    window.location.href = "teacher.html";
}
function searchData(){

    let value = document.getElementById("searchInput").value;

    if(value === ""){
        alert("Please enter a search term");
        return;
    }

    alert("Searching for: " + value);
}
function openC(){
    alert("C Language Channels");
}

function openCpp(){
    alert("C++ Channels");
}

function openJava(){
    alert("Java Channels");
}

function openPython(){
    alert("Python Channels");
}
function searchData(){

    let value = document.getElementById("searchInput").value.toLowerCase();

    if(value === ""){
        alert("Please enter a search term");
        return;
    }

    // Languages
    if(
        value === "c" ||
        value === "c++" ||
        value === "java" ||
        value === "python" ||
        value === "javascript" ||
        value === "html" ||
        value === "css" ||
        value === "php" ||
        value === "go"
    ){
        window.location.href = "channel.html";
    }

    // Teachers
    else if(
        value === "codewithharry" ||
        value === "hitesh choudhary" ||
        value === "shradha khapra" ||
        value === "chai aur code"
    ){
        window.location.href = "teacher.html";
    }

    else{
        alert("No result found");
    }
}
function searchData(){

    let value = document.getElementById("searchInput")
    .value.toLowerCase().trim();

    if(value === "java"){
        window.location.href = "java.html";
    }

    else if(value === "python"){
        window.location.href = "python.html";
    }

    else if(value === "c"){
        window.location.href = "c.html";
    }

    else if(value === "c++"){
        window.location.href = "cpp.html";
    }

    else if(value === "html"){
        window.location.href = "html.html";
    }

    else if(value === "css"){
        window.location.href = "css.html";
    }

    else if(value === "javascript"){
        window.location.href = "javascript.html";
    }

    else if(value === "php"){
        window.location.href = "php.html";
    }

    else if(value === "go"){
        window.location.href = "go.html";
    }

    else{
        alert("No result found");
    }
}

// function closeChat(){
//     document.getElementById("chatbox").style.display = "none";
// }

// function submitReview(){

//     let review =
//     document.getElementById("reviewText").value;

//     if(review.trim() === ""){
//         alert("Please write a review.");
//         return;
//     }

//     alert("Thank you for your feedback!");

//     document.getElementById("reviewText").value = "";
// }

// function closeChat(){
//     document.getElementById("chatbox").style.display = "none";
// }
let images = [
    "images/focused-students-using-tablet-discussing-information.jpg",
    "images/Bolsas para Universitários_ Quais Bolsas Estão___.jpg",
    "images/Degrees in hand, happiness in heart!.jpg",
    "images/How we’re rebuilding literacy–and confidence–in our high school.jpg"
];

let current = 0;

setInterval(() => {

    current++;

    if(current >= images.length){
        current = 0;
    }

    document.querySelector(".container2").style.backgroundImage =
    `url('${images[current]}')`;

}, 3000);

// function openChat() {
//     document.getElementById("chatbox").style.bottom = "0";
// }

// function closeChat() {
//     document.getElementById("chatbox").style.bottom = "-180px";
// }



function submitReview() {
    let review = document.getElementById("reviewText").value;

    if (review.trim() === "") {
        alert("Please write feedback!");
        return;
    }

    alert("Thanks for feedback 👍");
    document.getElementById("reviewText").value = "";
}

function openCodeWithHarry() {
    window.open("https://www.youtube.com/@CodeWithHarry", "_blank");
}
