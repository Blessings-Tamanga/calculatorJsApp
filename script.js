const fieldinput = document.getElementById("fieldInput");


function show(char){
     fieldinput.value += char;
}

function clear(){
    fieldinput.value = "";
}

function deleteContent(){
    fieldinput.value -= char;
}

function calculate(){
    fieldinput.value = eval(fieldinput.value);
}