// document.getElementById('btn-history')
// .addEventListener('click',function(event){
//     event.preventDefault();
    
//     this.classList.add('bg-lime-300');
//     document.getElementById('btn-donation').classList.remove('bg-lime-300');
//     document.getElementById('history').classList.remove('hidden');
//     document.getElementById('donation').classList.add('hidden');
    
//     const titleNoakhali = document.getElementById('title-noakhali');
//     const firstDonationInput = getInputValuById('donation-input-1');
//     if (isNaN(firstDonationInput) || firstDonationInput <= 0) {
//         return;
//     };
//     const h1 = document.createElement('h1');
            
//             h1.innerText = `
//                 ${firstDonationInput} donated for ${titleNoakhali.innerText};
//             `
//             document.getElementById('firstHistory').appendChild(h1);
//     const now = new Date();
//     const formattedDate = now.toLocaleString();
//     document.getElementById('noakhali-date').innerText = formattedDate;

// });

document.getElementById('btn-history')
.addEventListener('click', function (event) {
    event.preventDefault();

    this.classList.add('bg-lime-300');
    document.getElementById('btn-donation').classList.remove('bg-lime-300');
    document.getElementById('history').classList.remove('hidden');
    document.getElementById('donation').classList.add('hidden');

    addDonationHistory(
        'title-noakhali',
        'donation-input-1',
        'firstHistory',
        'noakhali-date'
    );
});

document.getElementById('btn-history')
.addEventListener('click', function (event) {
    event.preventDefault();

    this.classList.add('bg-lime-300');
    document.getElementById('btn-donation').classList.remove('bg-lime-300');
    document.getElementById('history').classList.remove('hidden');
    document.getElementById('donation').classList.add('hidden');

    addDonationHistory(
        'title-feni',
        'donation-input-2',
        'secondHistory',
        'feni-date'
    );
});
document.getElementById('btn-history')
.addEventListener('click', function (event) {
    event.preventDefault();

    this.classList.add('bg-lime-300');
    document.getElementById('btn-donation').classList.remove('bg-lime-300');
    document.getElementById('history').classList.remove('hidden');
    document.getElementById('donation').classList.add('hidden');

    addDonationHistory(
        'title-noakhali',
        'donation-input-3',
        'thirdHistory',
        'quota-date'
    );
});
document.getElementById('btn-donation')
    .addEventListener('click',function(event){
        event.preventDefault();

    this.classList.add('bg-lime-300');
    document.getElementById('donation').classList.remove('hidden');
    document.getElementById('history').classList.add('hidden');
    });

const donationBtn = document.getElementById("button-1");
  const donationModal = document.getElementById("donation_modal");

  donationBtn.addEventListener("click", function () {
    donationModal.showModal();
  });
