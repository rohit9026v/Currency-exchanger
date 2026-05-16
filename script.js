let amount = document.querySelector("#amount");
let convertBtn = document.querySelector("#convert");
let from = document.querySelector("#from");
let to = document.querySelector("#to");
let dropdowns = document.querySelectorAll(".dropdown select");
let msg = document.querySelector("#msg");




        //dropdown loops

for(let select of dropdowns){
    for(let currCode in countryList){
        let newoption = document.createElement("option");
        newoption.innerText = currCode;
        newoption.value = currCode;
        if(select.name === "from" && currCode === "USD"){
            newoption.selected = "selected"
        }
          else if(select.name === "to" && currCode === "INR"){
            newoption.selected = "selected"
        }
        select.append(newoption)
    }
    select.addEventListener("change", (evt)=> {
        updateflag(evt.target);
    })
}


        //flag Update function

const updateflag = (element) => {
    let newSrc = `https://flagsapi.com/${countryList[element.value]}/flat/64.png`;
    let img = element.parentElement.parentElement.querySelector(".flag")
    img.src = newSrc;
}



        //fetch request

async function fetchRate() {
    let fromCurr = from.value.toLowerCase();
    let toCurr = to.value.toLowerCase();
    if(!amount.value || amount.value <= 0){
        msg.innerText = `Kindly enter a valid amount`;
        return
    }
    try{
        let response = await fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromCurr}.json`);
        if(!response.ok){
            msg.innerText = `Something went wrong`;
            return
        }
    let data = await response.json();
    console.log(data);
    let convertedVal = data[fromCurr][toCurr]*amount.value;
    msg.innerText = `${amount.value} ${fromCurr.toUpperCase()} = ${convertedVal.toFixed(2)} ${toCurr.toUpperCase()}`;
    // console.log();
    // let finalVal = amount.value*data[toCurr]*1000;
    //`1${fromCurr.toUpperCase()} = ${data[fromCurr][toCurr].toFixed(4)} ${toCurr.toUpperCase()}`
    // console.log(finalVal);
    
    } catch(err){
        msg.innerText = `Failed to fetch exchange rate`;
        console.log(err);
    }
    
    
}
        //event on convert button

convertBtn.addEventListener("click", () => {
    msg.innerText = "Fetching exchange rate...";
    setTimeout(() => {
        fetchRate()
    }, 500);
})