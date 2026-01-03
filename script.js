// ===== Currency API Base URL =====
const BASE_URL ="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies"

// ===== DOM Elements =====
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

// ===== Populate Currency Dropdowns =====
for(let select of dropdowns){
    for(currCode in countryList){
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if(select.name === "from" && currCode ==="USD"){
            newOption.selected = "selected";
        }else if(select.name === "to" && currCode ==="INR"){
            newOption.selected = "selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change", (evt) =>{
        updateFlag(evt.target);
    })
}

// ===== Update Flag Image =====
const updateFlag = (element) =>{
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
}

// ===== Currency Conversion =====
btn.addEventListener("click", async (evt) => {
    evt.preventDefault();
    const amount = document.querySelector(".amount input");
    let amtVal = Number(amount.value);

    // Validate amount input
    if(amtVal === "" || amtVal < 1){
        amtVal = 1;
        amount.value = "1";
    }
    
     // Build API URL for selected "from" currency
    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;

    // Fetch exchange rate data
    let response = await fetch(URL);
    let data = await response.json(); 

     // Extract conversion rate
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
    
    let finalAmount = amtVal * rate;
    msg.innerHTML = `<strong>${amtVal} ${fromCurr.value} = ${finalAmount.toFixed(2)} ${toCurr.value}</strong>`;
})

