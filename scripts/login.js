const loginBtn = document.getElementById("login-btn")
.addEventListener("click", function(){
    // console.log("Login button clicked");
    // get mobile number
    const inputNumber =document.getElementById("input-number").value;
    console.log("Mobile number entered:", inputNumber);
    // get pin
    const inputPin =document.getElementById("input-pin").value;
    console.log("Pin entered:", inputPin);
    // number and pin validation
    if(inputNumber === "07014951995" && inputPin === "1995"){
        alert("Login successful!");
        window.location.assign("../home.html");
    }else{
        alert("Invalid!!! Please try again.");
    }
})