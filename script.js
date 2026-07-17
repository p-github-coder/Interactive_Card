let holder_name_input = document.getElementById("holder_name_input");
let number_input = document.getElementById("number_input");
let exp_month = document.getElementById("exp-month");
let exp_year = document.getElementById("exp-year");
let cvc_input = document.getElementById("cvc_input");

let hname_error = document.getElementById("hname_error");
let number_error = document.getElementById("number_error");
let exp_error = document.getElementById("exp_error");
let CVCnumber_error = document.getElementById("CVCnumber_error");

let submit_btn = document.getElementById("submit_btn");


number_input.addEventListener("input", function(e) {
    let value = e.target.value.replace(/\D/g, ""); 
    let formattedValue = value.match(/.{1,4}/g)?.join(" ") || "";
    e.target.value = formattedValue;
});

submit_btn.addEventListener("click", function(){
    let valid = true;

    if (holder_name_input.value === "") {
        holder_name_input.style.border = "1px solid red";
        hname_error.innerHTML = "Cardholder name is required";
        valid = false;
    } else {
        holder_name_input.style.border = "1px solid black";
        hname_error.innerHTML = "";
    }

    if (number_input.value === "") {
        number_input.style.border = "1px solid red";
        number_error.innerHTML = "Card number is required";
        valid = false;
    } else {
        number_input.style.border = "1px solid black";
        number_error.innerHTML = "";
    }

    if (exp_month.value === "" || exp_year.value === "") {
        exp_month.style.border = "1px solid red";
        exp_year.style.border = "1px solid red";
        exp_error.innerHTML = "Expiry date is required";
        valid = false;
    } else {
        exp_month.style.border = "1px solid black";
        exp_year.style.border = "1px solid black";
        exp_error.innerHTML = "";
    }

    if (cvc_input.value === "") {
        cvc_input.style.border = "1px solid red";
        CVCnumber_error.innerHTML = "CVC is required";
        valid = false;
    } else {
        cvc_input.style.border = "1px solid black";
        CVCnumber_error.innerHTML = "";
    }

    if (valid) {
        document.getElementById("card_form").style.display = "none";
        document.getElementById("success_state").style.display = "block";
    }
});

document.getElementById("continue_btn").addEventListener("click", () => {
    window.location.reload();
});
