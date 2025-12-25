document.getElementById('button-1')
    .addEventListener('click', function(event){
        event.preventDefault();
        
        const addMoney = getInputValuById('donation-input-1');
        const previousMoney = getTextFieldValuById('existing-money');
        const totalMoney = addMoney + previousMoney;
        document.getElementById('existing-money').innerText = totalMoney;

        const accountBalance = getTextFieldValuById('accountBalance');
        const newBalance = accountBalance - addMoney;
        document.getElementById('accountBalance').innerText = newBalance;     
    });

document.getElementById('button-2')
    .addEventListener('click', function(event){
        event.preventDefault();
        
        const addMoney = getInputValuById('donation-input-2');
        const previousMoney = getTextFieldValuById('existing-money-2');
        const totalMoney = addMoney + previousMoney;
        document.getElementById('existing-money-2').innerText = totalMoney;

        const accountBalance = getTextFieldValuById('accountBalance');
        const newBalance = accountBalance - addMoney;
        document.getElementById('accountBalance').innerText = newBalance;     
    });

// quota part
document.getElementById('button-3')
    .addEventListener('click', function(event){
        event.preventDefault();
        
        const addMoney = getInputValuById('donation-input-3');
        const previousMoney = getTextFieldValuById('existing-money-3');
        const totalMoney = addMoney + previousMoney;
        document.getElementById('existing-money-3').innerText = totalMoney;

        const accountBalance = getTextFieldValuById('accountBalance');
        const newBalance = accountBalance - addMoney;
        document.getElementById('accountBalance').innerText = newBalance;     
    });



