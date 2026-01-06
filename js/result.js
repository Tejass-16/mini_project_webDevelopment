$("#score").text(localStorage.getItem("score")+" / 5");

function logout(){
 localStorage.removeItem("loggedIn");
 window.location="index.html";
}
