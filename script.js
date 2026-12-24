const convertButton = document.querySelector('.convert-button');
const currencySelect = document.querySelector('.currency-select');

function convertValues() {
    const inputCurrencyValue = document.querySelector('.input-currency').value
    const currencyValueToConvert = document.querySelector('.currency-value-to-convert')
    const currencyValueToConverted = document.querySelector(".currency-value")

    const dolarToday = 5.2
    const euroToday = 6.2
    const libraToday = 7.2
    const bitcoinToday = 266441
    const ethereumToday = 8335
    const realToday = 1.0

    if (currencySelect.value == 'dolar') {
        currencyValueToConverted.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(inputCurrencyValue/dolarToday)

    }

    if (currencySelect.value == 'libra') {
        currencyValueToConverted.innerHTML = new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'GBP'
        }).format(inputCurrencyValue/libraToday)
    }

    if (currencySelect.value == 'real') {
        currencyValueToConverted.innerHTML = new Intl.NumberFormat('pt-br', {
            style: 'currency',
            currency: 'BRL'
        }).format(inputCurrencyValue/realToday)
    }

    if (currencySelect.value == 'bitcoin') {
        currencyValueToConverted.innerHTML = new Intl.NumberFormat('de-DE', {
            style: 'currency',
            currency: 'BTC'
        }).format(inputCurrencyValue/bitcoinToday)
    }

    if (currencySelect.value == 'euro') {
        currencyValueToConverted.innerHTML = new Intl.NumberFormat('de-DE', {
            style: 'currency',
            currency: 'EUR'
        }).format(inputCurrencyValue/euroToday)
    }

    if (currencySelect.value == 'ethereum') {
        currencyValueToConverted.innerHTML = new Intl.NumberFormat('de-DE', {
            style: 'currency',
            currency: 'ETH'
        }).format(inputCurrencyValue/ethereumToday)
    }

    currencyValueToConvert.innerHTML = new Intl.NumberFormat('pt-br', {
        style: 'currency',
        currency: 'BRL'
    }).format(inputCurrencyValue)

};

function chanCurrency() {
   const currencyName = document.getElementById('currency-name')
   const currencyImage = document.querySelector('.currency-img')

   if (currencySelect.value == 'dolar') {
    currencyName.innerHTML = 'Dólar Americano'
    currencyImage.src = './assets/dolar.png'
   }

   if (currencySelect.value == 'libra') {
    currencyName.innerHTML = 'Libra Esterlina'
    currencyImage.src = './assets/libra.png'
   }

   if (currencySelect.value == 'real') {
    currencyName.innerHTML = 'Real'
    currencyImage.src = './assets/real.png'
   }

   if (currencySelect.value == 'euro') {
    currencyName.innerHTML = 'Euro'
    currencyImage.src = './assets/euro.png'
   }

   if (currencySelect.value == 'bitcoin') {
    currencyName.innerHTML = 'Bitcoin'
    currencyImage.src = './assets/bitcoin.png'
   }

   if (currencySelect.value == 'ethereum') {
    currencyName.innerHTML = 'Ethereum'
    currencyImage.src = './assets/ethereum.png'
    currencyImage.style.width = '55px'
    currencyImage.style.height = '55px'
   }
}

convertValues()

currencySelect.addEventListener('change', chanCurrency)
convertButton.addEventListener('click', convertValues);