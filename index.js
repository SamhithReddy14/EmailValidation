console.log("This is my script");

let result = {
    "tag": "",
    "free": false,
    "role": false,
    "user": "anugusamhithreddy",
    "email": "anugusamhithreddy@example.com",
    "score": 0.98,
    "state": "deliverable",
    "domain": "example.com",
    "reason": "valid_mailbox",
    "mx_found": true,
    "catch_all": null,
    "disposable": false,
    "smtp_check": true,
    "did_you_mean": "",
    "format_valid": true
};

submitBtn.addEventListener("click", async (e) => {
    e.preventDefault();
    console.log("Clicked!");
    resultCont.innerHTML = `<img width="123" src="img/loading.svg" alt="">`;
    
    let key = "ema_live_IXIBvE0qTZ8ZToaE6VIqDSgGAvjtbDudy05LECUq";
    let email = document.getElementById("username").value; 
    let url = `https://api.emailvalidation.io/v1/info?apikey=${key}&email=${email}`;
    
    let res = await fetch(url);
    let result = await res.json();
    let str = ``;
    
    for (key of Object.keys(result)) {
        if (result[key] !== "" && result[key] !== " ") { 
            str += `<div>${key}: ${result[key]}</div>`;
        }
    }

    console.log(str);
    resultCont.innerHTML = str;
});
