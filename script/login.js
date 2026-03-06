document.getElementById("login-btn").addEventListener("click", function (){

    const userInput = document.getElementById("input-number");
    const userName = userInput.value;

    
    const passwordInput = document.getElementById("input-password");
    const loginPassword = passwordInput.value;

    if(userName==="admin" && loginPassword === "admin123"){
        // alert("Login Successfull");
        window.location.assign("home.html")
    
    }
    else{
        alert("Login Failed");
        return;
    }


    console.log(contactNumber, loginPassword)

    });
