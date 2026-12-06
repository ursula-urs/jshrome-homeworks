let textarea = document.getElementById("editor");
textarea.addEventListener("input", ()=>{
    localStorage.setItem("text", textarea.value);
})

textarea.value = localStorage.getItem("text");