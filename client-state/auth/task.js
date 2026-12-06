const button = document.getElementById("signin__btn");
const form = document.querySelector("#signin__form")
form.addEventListener('submit', (event)=>{
    event.preventDefault();
    var formData = new FormData(form);
    let xhr = new XMLHttpRequest();
    xhr.open('POST', 'http://localhost:3333/auth');
    xhr.responseType = 'json';


    xhr.addEventListener('load', () => {
        if(xhr.status === 200 && xhr.response.success){
            localStorage.setItem("user_id", xhr.response.user_id);
            const id = document.getElementById("user_id");
            id.textContent = localStorage.getItem("user_id");
            form.classList.remove("signin_active");
            const formWelcome = document.getElementById("welcome");
            formWelcome.classList.add("welcome_active");
        }else{
            alert("Неверный логин или пароль")
        }

        })
         xhr.send(formData);
})

const user = localStorage.getItem("user_id");
if (user) {
    const id = document.getElementById("user_id");
    id.textContent = user;

    const signin = document.getElementById("signin");
    signin.classList.remove("signin_active");

    const formWelcome = document.getElementById("welcome");
    formWelcome.classList.add("welcome_active");
}