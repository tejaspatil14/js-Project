
const form = document.querySelector('form');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const height = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);

    const result = document.getElementById('result');

    if (isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
        result.innerHTML = "Please enter valid values for height and weight.";
        return;
    }

    const heightInMeter = height / 100;

    const bmi = weight / (heightInMeter * heightInMeter);

    result.innerHTML = `Your BMI is: ${bmi.toFixed(2)}`;
});
