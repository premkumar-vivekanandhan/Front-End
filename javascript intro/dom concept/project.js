let isChanged = false;

function changebg() {
    let form = document.getElementsByClassName("one")[0];

    if (isChanged == false) {
        form.style.backgroundColor = "white";
        form.style.color = "black";
        document.body.style.backgroundColor = "black";
        isChanged = true;
    }
    else {
        form.style.backgroundColor = "black";
        form.style.color = "white";
        document.body.style.backgroundColor = "white";
        isChanged = false;
    }
}