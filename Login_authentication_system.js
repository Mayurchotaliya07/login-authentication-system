let account = [];
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let currentUserEmail = null;

function mainMenu(){
    console.log("Welcome to User Authentication system")
    console.log("1.Sign up")
    console.log("2. Login")
    console.log("3. Exit")

    rl.question("What you want to do?: ", (answer) => {
        answer = Number(answer)

        if(isNaN(answer)){
            console.log("Please Enter correct number")
            mainMenu()
            return
        }

        if(answer === 1){
            signUp()
        } else if (answer === 2){
            login()
        } else if(answer === 3){
            exit()
        } else{
            console.log("please enter number carefully")
            mainMenu()
            return
        }
    })
}

function passWord(answer){
    rl.question("Enter Password it must conatain 1 special character 1 number and it must be greater 6: " , (a1) => {
        a1 = a1.trim()

        const special = ["!","@","#","$","%","^","&","*","(",")","_","-","|","/",","]

        const num = ["1","2","3","4","5","6","7","8","9","0"]

        const checkSpecial =special.some(s => a1.includes(s))

        const checkNum = num.some(n => a1.includes(n))

        const mail = answer

        if(a1.length >= 6 && checkSpecial && checkNum){
            console.log("Your password is strong")
            const newId = {
                id: account.length + 1,
                Email: mail,
                Password: a1
            }

            account.push(newId)
            console.log("Your account succesfully created")
            logInMenu(mail)
        } else {
            console.log("Your password doesn't match with our condition please try again")
            passWord(mail)
            return
        }
    })
}

function signUp(){
    rl.question("Enter your email id: ", (answer) => {
        answer = answer.trim()

        if(!answer.includes("@")){
            console.log("Your email must include @ please try again")
            signUp()
            return
        }

        const checkEmail = account.some(s => s.Email === answer)
        if(checkEmail){
            console.log('Your email is already registered please try again with different id')
            signUp()
            return
        }
        
        passWord(answer)


    })

        
}

function login(){
    rl.question("Enter your email: ", (answer) => {
        answer = answer.trim()

        rl.question("Enter your Password: ", (a1) => {
            a1 = a1.trim()

            const user = account.find(u => u.Email === answer && u.Password === a1);

            if (user) {
                currentUserEmail = user.Email;
                console.log("Login successful");
                logInMenu(currentUserEmail);
            } else {
                console.log("Invalid email or password");
                mainMenu();
            }
        })
    })
}

function logInMenu(email){
    console.log("1. Profile")
    console.log("2. Logout")

    rl.question("now what do you want to do?: ", (answer) => {
        answer = Number(answer)

        if(isNaN(answer)){
            console.log("Please enter correct number")
            logInMenu(email)
            return
        }

        if(answer === 1){
            profile(email)
        } else if(answer === 2){
            logout()
        } else {
            console.log("please select correct number")
            logInMenu(email)
            return
        }
    })
}

function profile(email){
    const mail = email
    console.log(`welcome ${mail}`)

    rl.question("Do you want to go back? ", (answer) => {
        answer = answer.toLowerCase().trim()

        if(answer === "yes"){
            logInMenu(email)
            return
        } else if (answer === "no"){
            profile(email)
            return
        } else{
            console.log("enter correctly")
            profile(email)
            return
        }
    })
}

function logout(){
    rl.question("Do you really want to logout? ", (answer) => {
        answer = answer.toLowerCase().trim()

        if(answer === "yes"){
            console.log("Logout sucessfull")
            mainMenu()
            return
        } else if(answer === "no"){
            console.log("okay")
            logInMenu(currentUserEmail)
            return
        } else {
            console.log('Please enter correct yes or no')
            logout()
            return
        }
    })
}

function exit(){
    rl.question("Are you really want to exit?(yes or no)", (answer) => {
        answer = answer.toLowerCase().trim()
        
        if(answer === "yes"){
            console.log("Good bye")
            rl.close()
        } else if(answer === "no"){
            mainMenu()
        } else {
            console.log("please enter yes or no correctly")
            exit()
            return
        }
    })
}

mainMenu()