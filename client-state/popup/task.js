const modalContent = document.getElementById("subscribe-modal");
const close = document.querySelector(".modal__close");

if(document.cookie.includes("modalClosed=true")){
    console.log("Уже открывали");
}else{
    setTimeout(() => {
    modalContent.classList.add("modal_active");
    
    close.addEventListener("click", ()=>{
        modalContent.classList.remove("modal_active");
        document.cookie = "modalClosed=true; max-age=1209600"; 
    }) 

}, 1000);

}