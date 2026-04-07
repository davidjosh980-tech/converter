const convertBtn = document.getElementById('convert-btn');

const len = document.getElementById('len');
const vol = document.getElementById('vol');
const mass = document.getElementById('mass');

let lenValue = document.getElementById('length-value');
let volValue = document.getElementById('vol-value');
let massValue = document.getElementById('mass-value');

let metres = document.getElementById('metres');
let feet = document.getElementById('feet');
let gallons = document.getElementById('gallons');
let litres = document.getElementById('litres');
let kilogram = document.getElementById('kilogram');
let pounds = document.getElementById('pounds');

let lengthChoice;
let volumeChoice;
let massChoice;

metres.addEventListener('click', () => {
    metres.style.background = 'blue';
    feet.style.background = 'white';
    lengthChoice = metres;
});

feet.addEventListener('click', () => {
    feet.style.background = 'red';
    metres.style.background = 'white';
    lengthChoice = feet;
});

litres.addEventListener('click', () => {
    litres.style.background = 'blue';
    gallons.style.background = 'white';
    volumeChoice = litres;
});

gallons.addEventListener('click', () => {
    gallons.style.background = 'red';
    litres.style.background = 'white';
    volumeChoice = gallons;
});

kilogram.addEventListener('click', () => {
    kilogram.style.background = 'blue';
    pounds.style.background = 'white';
    massChoice = kilogram;
});

pounds.addEventListener('click', () => {
    pounds.style.background = 'red';
    kilogram.style.background = 'white';
    massChoice = pounds;
});

const converter = () => {
    let lengthValue = Number(lenValue.value);
    let volumeValue = Number(volValue.value);
    let massiveValue = Number(massValue.value);

    if (lengthChoice === metres) {
        document.getElementById("len-result").innerText =
    `${lengthValue * 3.281} ft`;
    }else if 
         (lengthChoice === feet) {
            document.getElementById("len-result").innerText =
    `${lengthValue / 3.281} m`;
         }
    if (volumeChoice === litres) {
        document.getElementById("vol-result").innerText =
    `${volumeValue * 0.264} gallons`;
    }else if 
         (volumeChoice === gallons) {
            document.getElementById("vol-result").innerText =
    `${volumeValue / 0.264} litres`;
    
    if (massChoice === kilogram) {
        document.getElementById("mass-result").innerText =
    `${massValue * 2.205} pounds`;
    }else if 
         (massChoice === pounds) {
            document.getElementById("mass-result").innerText =
    `${massValue / 2.205} kilogram`;
        };

        if (!lengthChoice && !volumeChoice && !massChoice) {
    alert("Please select units first");
    return;
};
         }
    };

convertBtn.addEventListener('click', converter);