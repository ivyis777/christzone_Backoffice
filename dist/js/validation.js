function validateEmail(inputtxt) {
    var letters = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
    if (inputtxt.match(letters)) {
        return (true)
    }
    return (false);
}

function allLetter(inputtxt) {
    var letters = /^[A-Za-z]+$/;
    if (inputtxt.match(letters)) {
        return (true)
    }
    else {
        return (false);
    }
}


function allLetterandspace(inputtxt) {
    var letters = /^[A-Za-z\s]{1,}[\.]{0,1}[A-Za-z\s]{0,}$/;
    if (inputtxt.match(letters)) {
        return (true)
    }
    else {
        return (false);
    }
}


function isAmount(inputtxt) {
    var letters = /^\d{0,4}(\.\d{0,2})?$/;
    if (inputtxt.match(letters)) {
        return (true)
    }
    else {
        return (false);
    }
}

function required(inputtx) {
    if (inputtx.length == 0) {
        return false;
    }
    return true;
}

function checkPassword(inputtxt) {
    var passw = /^[A-Za-z]\w{7,14}$/;
    if (inputtxt.match(passw)) {
          return true;
    }
    else {
            return false;
    }
}