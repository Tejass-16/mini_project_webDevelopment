function signup(){
 let user = suUser.value;
 let pass = suPass.value;
 localStorage.setItem(user,pass);
 alert("Signup Successful!");
}

function signin(){
 let user = siUser.value;
 let pass = siPass.value;
 if(localStorage.getItem(user)===pass){
   localStorage.setItem("loggedIn",user);
   window.location="quiz.html";
 }else{
   alert("Invalid Credentials");
 }
}
