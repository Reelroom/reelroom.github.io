function search() {
    let input = document.getElementById('searchbar').value
    input = input.toLowerCase();
    let x = document.getElementsByClassName('listitem');
    for (i = 0; i < x.length; i++) {
        if (!x[i].innerHTML.toLowerCase().includes(input)) {
            x[i].style.display = "none";
        }
        else {
            x[i].style.display = "";
        }
    }
}

window.addEventListener('load', function () {
    const target = document.getElementById("loading");
    target.style.opacity = '0';
    setTimeout(() => {
        target.remove();
    }, 1000);
})