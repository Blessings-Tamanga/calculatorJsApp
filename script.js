const fieldinput = document.getElementById("fieldInput");


function show(char){
     fieldinput.value += char;
}

function clearContent(){
       fieldinput.value = "";
}

function deleteContent(){
    fieldinput.value = fieldinput.value.slice(0, -1);
}

function calculate(){
    fieldinput.value = eval(fieldinput.value);
}