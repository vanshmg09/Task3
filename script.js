const quizData = [
{
question:"Which language is used for web page structure?",
options:["Python","HTML","Java","C++"],
answer:"HTML"
},
{
question:"Which CSS property changes text color?",
options:["font-size","background","color","padding"],
answer:"color"
},
{
question:"Which keyword declares a variable in JavaScript?",
options:["var","int","string","float"],
answer:"var"
},
{
question:"Which symbol is used for comments in JavaScript?",
options:["//","<!-- -->","#","**"],
answer:"//"
},
{
question:"Which company developed JavaScript?",
options:["Google","Microsoft","Netscape","Apple"],
answer:"Netscape"
}
];

const question=document.getElementById("question");
const options=document.querySelectorAll(".option");
const nextBtn=document.getElementById("next-btn");
const result=document.getElementById("result");
const scoreText=document.getElementById("score");
const restartBtn=document.getElementById("restart-btn");

let currentQuestion=0;
let score=0;

loadQuestion();

function loadQuestion(){

resetButtons();

let current=quizData[currentQuestion];

question.innerText=current.question;

options.forEach((button,index)=>{
button.innerText=current.options[index];

button.onclick=()=>{
checkAnswer(button,current.answer);
}
});

}

function checkAnswer(button,answer){

options.forEach(btn=>btn.disabled=true);

if(button.innerText===answer){
button.classList.add("correct");
score++;
}else{
button.classList.add("wrong");

options.forEach(btn=>{
if(btn.innerText===answer){
btn.classList.add("correct");
}
});
}

}

nextBtn.onclick=()=>{

currentQuestion++;

if(currentQuestion<quizData.length){
loadQuestion();
}else{
showResult();
}

};

function resetButtons(){

options.forEach(btn=>{
btn.disabled=false;
btn.classList.remove("correct");
btn.classList.remove("wrong");
});

}

function showResult(){

document.getElementById("quiz").classList.add("hide");
result.classList.remove("hide");

scoreText.innerText=`${score} / ${quizData.length}`;

}

restartBtn.onclick=()=>{

currentQuestion=0;
score=0;

result.classList.add("hide");
document.getElementById("quiz").classList.remove("hide");

loadQuestion();

};