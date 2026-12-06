
let users = JSON.parse(localStorage.getItem("users")) || [];

async function hashPassword(password, salt) {
    let data = new TextEncoder().encode(salt + password);
    let hash = await crypto.subtle.digest("SHA-256", data);

    return Array.from(new Uint8Array(hash))
        .map(b => b.toString(16).padStart(2, "0"))
        .join("");
}

document.getElementById("register-form")
    .addEventListener("submit", async function(e) {

    e.preventDefault();

    let name = document.getElementById("register-name").value.trim();

    let email = document.getElementById("register-email").value.trim().toLowerCase();

    let password = document.getElementById("register-password").value;

    if (name === "" || email === "" || password === "") {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }
    if (password.length < 6) {
        alert("Mật khẩu phải có ít nhất 6 ký tự!");
        return;
    }

    for (let i = 0; i < users.length; i++) {

        if (users[i].email === email) {
            alert("Email này đã được đăng ký!");
            return;
        }

    }
    let salt = crypto.randomUUID();

    let user = {
        name: name,
        email: email,
        salt: salt,
        passwordHash: await hashPassword(password, salt)
    };
    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));


    alert("Đăng ký tài khoản thành công!");

    document.getElementById("register-form").reset();

});
document.getElementById("login-form")
    .addEventListener("submit", async function(e) {

    e.preventDefault();

    let email = document.getElementById("login-email").value.trim().toLowerCase();

    let password = document.getElementById("login-password").value;

    for (let i = 0; i < users.length; i++) {

        if (users[i].email === email) {

            let hash = await hashPassword(password, users[i].salt);

            if (users[i].passwordHash === hash) {

                let currentUser = {
                    name: users[i].name,
                    email: users[i].email
                };
                localStorage.setItem(
                    "currentUser",
                    JSON.stringify(currentUser)
                );


                alert("Đăng nhập thành công!");


                document.getElementById("login-form").reset();

                showUser();

                return;

            }

        }

    }


    alert("Email hoặc mật khẩu không chính xác!");

});


function showUser() {

    let currentUser = JSON.parse(
        localStorage.getItem("currentUser")
    );


    if (currentUser !== null) {

       
        document.getElementById("user-info").textContent =
            "Xin chào, " + currentUser.name + "!";


        
        document.getElementById("user-section").hidden = false;


       
        document.getElementById("account-section").hidden = true;

    } else {

       
        document.getElementById("user-section").hidden = true;


      
        document.getElementById("account-section").hidden = false;

    }

}


document.getElementById("logout")
    .addEventListener("click", function() {

    localStorage.removeItem("currentUser");


    alert("Đăng xuất thành công!");

    showUser();

});
showUser();
// CHON DANG NHAP HOAC DANG KY

let choiceSection = document.getElementById("choice-section");
let loginSection = document.getElementById("login-section");
let registerSection = document.getElementById("register-section");

// Hien form dang nhap
document.getElementById("show-login").onclick = function() {
    choiceSection.hidden = true;
    loginSection.hidden = false;
};

// Hien form dang ky
document.getElementById("show-register").onclick = function() {
    choiceSection.hidden = true;
    registerSection.hidden = false;
};

// Quay lai tu dang nhap
document.getElementById("back-login").onclick = function() {
    loginSection.hidden = true;
    choiceSection.hidden = false;
};

// Quay lai tu dang ky
document.getElementById("back-register").onclick = function() {
    registerSection.hidden = true;
    choiceSection.hidden = false;
};