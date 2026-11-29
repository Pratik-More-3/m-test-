let box = document.getElementById("box");
let showBtn = document.getElementById("showBtn");
let hideBtn = document.getElementById("hideBtn");
let btn = document.getElementById("btn");

showBtn.addEventListener("click", function () {
    box.classList.remove("d-none");
});

hideBtn.addEventListener("click", function () {
    box.classList.add("d-none");
});



btn.addEventListener("click", function () {

    box.classList.toggle("d-none");

});