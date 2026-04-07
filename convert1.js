const converter = () => {

    let lengthValue = Number(lenValue.value);
    let volumeValue = Number(volValue.value);
    let massiveValue = Number(massValue.value);

    if (!lengthChoice || !volumeChoice || !massChoice) {
        alert("Please select units first");
        return;
    }

    if (lengthChoice === metres) {
        len.innerText = `${lengthValue * 3.281} ft`;
    } else if (lengthChoice === feet) {
        len.innerText = `${lengthValue / 3.281} m`;
    }

    if (volumeChoice === litres) {
        vol.innerText = `${volumeValue * 0.264} gallons`;
    } else if (volumeChoice === gallons) {
        vol.innerText = `${volumeValue / 0.264} litres`;
    }

    if (massChoice === kilogram) {
        mass.innerText = `${massiveValue * 2.205} pounds`;
    } else if (massChoice === pounds) {
        mass.innerText = `${massiveValue / 2.205} kilograms`;
    }

};s