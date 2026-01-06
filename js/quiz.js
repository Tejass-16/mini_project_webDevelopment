let questions = [
 {q:"What does HTML stand for?", o:["Hyper Text Markup Language","Home Tool Markup Language","Hyperlinks Text Mark Language","High Text Machine Language"], a:0},
 {q:"Which CSS property controls text size?", o:["font-style","text-size","font-size","text-style"], a:2},
//  {q:"Which HTML tag is used for JavaScript?", o:["<script>","<js>","<javascript>","<code>"], a:0},
 {q:"Bootstrap is mainly used for?", o:["Database","Styling","Server","Logic"], a:1},
 {q:"Which is NOT a JavaScript framework?", o:["React","Angular","Vue","Django"], a:3},
//  {q:"Which tag creates a hyperlink?", o:["<a>","<link>","<href>","<hyper>"], a:0},
 {q:"Which CSS position removes element from flow?", o:["relative","absolute","static","fixed"], a:1},
 {q:"Which is client-side language?", o:["PHP","Python","JavaScript","Java"], a:2},
 {q:"What does CSS stand for?", o:["Cascading Style Sheets","Computer Style Sheets","Creative Style Sheets","Colorful Style Sheets"], a:0},
 {q:"Which HTML attribute is used for inline CSS?", o:["class","style","css","id"], a:1},
 {q:"Which symbol is used for ID selector?", o:[".","#","*","@"], a:1},
 {q:"Which JS keyword declares variable?", o:["int","var","string","float"], a:1},
 {q:"Which input type hides text?", o:["text","password","email","hidden"], a:1},
 {q:"Which framework is CSS based?", o:["Bootstrap","Node","Express","MongoDB"], a:0},
//  {q:"Which HTML tag defines list?", o:["<ul>","<list>","<ol>","Both A & C"], a:3},
 {q:"Which property makes responsive layouts?", o:["flex","grid","media queries","All"], a:3},
 {q:"Which JS method outputs to console?", o:["log()","print()","console()","write()"], a:0},
 {q:"Which HTTP method sends data?", o:["GET","POST","FETCH","SEND"], a:1},
//  {q:"Which tag defines table row?", o:["<td>","<tr>","<th>","<table>"], a:1},
 {q:"Which JS library simplifies DOM?", o:["jQuery","React","Angular","Vue"], a:0}
];

let i = 0, score = 0, time = 15;
let timer;


let quiz = questions.sort(() => 0.5 - Math.random()).slice(0, 5);

function loadQ(){
  clearInterval(timer);         
  time = 15;                    
  $("#time").text(time);

  $("#question").text(quiz[i].q);
  $("#options").html("");

  quiz[i].o.forEach((x,j)=>{
    $("#options").append(`<div class="option" data-id="${j}">${x}</div>`);
  });

  $("#progress").css("width", ((i+1)/quiz.length)*100 + "%");

  startTimer();                  
}


$(document).on("click", ".option", function(){
  $(".option").removeClass("active");
  $(this).addClass("active");
});


$("#nextBtn").click(() => {
  let sel = $(".active").data("id");

  if(sel == quiz[i].a) score++;

  i++;

  if(i < quiz.length){
    loadQ();
  } else {
    localStorage.setItem("score", score);
    window.location = "result.html";
  }
});


function startTimer(){
  timer = setInterval(()=>{
    time--;
    $("#time").text(time);
    if(time === 0){
      clearInterval(timer);
      $("#nextBtn").click();
    }
  },1000);
}


loadQ();

