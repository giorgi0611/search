function filtersearch() {
    const input = document.getElementById("search-box")
    const filter = input.value.toLowerCase()
    const items = document.querySelectorAll(".items")
    for (let e = 0; e < items.length; e++) {
        const head = items[e].getElementsByTagName("h1")[0]
        const textValue = items[e].textContent || items[e].innerText
        if (textValue.toLowerCase().indexOf(filter) > -1) {
            items[e].style.display = ""
        }else{
            items[e].style.display = "none"
        }
    }
}
const dark = document.querySelector(".dark")
const aqua = document.querySelector(".aqua")
dark.addEventListener("click", () => {
    document.body.style.backgroundColor = "black"
})
aqua.addEventListener("click", () => {
    document.body.style.backgroundColor = "aqua"
})
