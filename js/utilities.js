function getInputValuById(id){
    const inputValue = document.getElementById(id).value;
    const inputAmount = parseFloat(inputValue);
    return inputAmount;   
};

function getTextFieldValuById(id){
    const textValue = document.getElementById(id).innerText;
    const textAmount = parseFloat(textValue);
    return textAmount; 
};

function addDonationHistory(titleId, inputId, historyContainerId, dateId) {
    const titleElement = document.getElementById(titleId);
    const donationAmount = getInputValuById(inputId);

    if (isNaN(donationAmount) || donationAmount <= 0) {
        return;
    }

    const h1 = document.createElement('h1');
    h1.innerText = `${donationAmount}tk is donated for ${titleElement.innerText}`;

    document.getElementById(historyContainerId).appendChild(h1);

    const now = new Date();
    const formattedDate = now.toLocaleString();
    document.getElementById(dateId).innerText = formattedDate;
}
