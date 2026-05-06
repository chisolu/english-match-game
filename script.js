let level = 1;
let score = 0;
let currentNumber;
let showWord ;

// level limits
function levelMax() {
    if (level === 1) return 10;
    if (level === 2) return 20;
    if (level === 3) return 50;
    return 100;
}

function toEnglish(n) {
    const ones = [
    "", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
     "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen",
      "eighteen", "ninteen"
 ];

const tens = [
    "", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty",
     "ninety"
];

if(n < 20) return ones[n];
let t = Math.floor( n / 10);
let o = n % 10;
return o === 0 ? tens[t] : tens[t] + " " + ones[o];
}

// // convert number 'n igbo
// function  toIgbo(n) {
//     if(n <= 10) return base[n];
//     if(n < 20) return "iri na" + base[n - 10];

//     if(n < 100) {
//         let t = Math.floor(n / 10);
//         let o = n % 10;
//         if(o === 0) return "iri" + base[t];
//         return "iri " + base[t] + " na " + base[o]; 
//     }
//     return "nari";
// } 

// show next question
function  nextQuestion() {
    currentNumber = Math.floor(Math.random() * levelMax()) + 1;
    showWord = Math.random() < 0.5;

    document.getElementById("question").innerText = 
    showWord ? toEnglish(currentNumber) : currentNumber;
    
    document.getElementById("answer").value = "";
    document.getElementById("message").innerText = "";
}

// check user answer
function checkAnswer() {
const input = document.getElementById("answer").value.trim().toLowerCase();
if(!input) return;

const correct = showWord
 ? String(currentNumber)
 : toEnglish(currentNumber);

// const message = document.getElementById("message");

if (input === correct) {
    score++;
    if (score === 30)  level = 4;
    else if (score >= 20) level = 3;
    else if (score >= 10) level  = 2;

    document.getElementById("message").className = "success"; 
    nextQuestion();
    document.getElementById("message").innerText = "correct ✔ 👍 🎉"; 
    message.style.color = "green"
} else {
    document.getElementById("message").innerText = `wrong ❌ 😜 correct answer is ${correct}`; 
    document.getElementById("message").className = "error"; 
    message.style.color = "red"
}
    document.getElementById("score").innerText = score; 
    document.getElementById("level").innerText = level; 

    // setTimeout(nextQuestion, 2000);
}

// start game
nextQuestion();