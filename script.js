const loginBtn = document.getElementById("loginBtn");
const loginOverlay = document.getElementById("loginOverlay");
const closeLogin = document.getElementById("closeLogin");

loginBtn.addEventListener("click", function (e){
    e.preventDefault();
    loginOverlay.style.display = "flex";
});
closeLogin.addEventListener("click", function () {
    loginOverlay.style.display = "none";
});
loginOverlay.addEventListener("click", function (e){
    if(e.target === loginOverlay)  {
        loginOverlay.style.display = "none"
        }
});



const signupBtn = document.getElementById("signupBtn");
const signupOverlay = document.getElementById("signupOverlay");
const backToLogin = document.getElementById("backToLogin");

signupBtn.addEventListener("click", function (e) {
    e.preventDefault();
    loginOverlay.style.display = "none";
    signupOverlay.style.display = "flex";

});
closeSignup.addEventListener("click", function () {
    signupOverlay.style.display = "none";
});
signupOverlay.addEventListener("click", function (e) {
    if (e.target === signupOverlay) {
        signupOverlay.style.display = "none"
    }
});

backToLogin.addEventListener("click", function (e){
        e.preventDefault();
         
    loginOverlay.style.display = "flex";
    signupOverlay.style.display = "none";
});

const loginForm = document.getElementById("loginForm");
loginForm.addEventListener("submit", function (e){
    e.preventDefault();
        window.location.href = "dashboard.html"
}
);