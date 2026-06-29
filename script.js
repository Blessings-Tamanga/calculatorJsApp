const fieldinput = document.getElementById("fieldInput");


function showContent(char) {
    fieldinput.value += char;
}

function clearContent() {
    fieldinput.value = "";
}

function deleteContent() {
    fieldinput.value = fieldinput.value.slice(0, -1);
}

function calculate() {
    let exp = fieldinput.value.replace(/√(\d+)/g, "Math.sqrt($1)");
    try {
        fieldinput.value = eval(exp);
    }
    catch (e) {
        fieldinput.value = "Error";
    }
}