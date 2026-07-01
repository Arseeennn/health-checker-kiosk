document.getElementById('bmiForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Capture inputs
    const name = document.getElementById('name').value.trim();
    const age = document.getElementById('age').value;
    const sex = document.getElementById('sex').value;
    const weight = parseFloat(document.getElementById('weight').value);
    const heightCm = parseFloat(document.getElementById('height').value);

    // Loop requirement: Validate all fields are filled
    const fields = ['name', 'age', 'sex', 'weight', 'height'];
    let allFilled = true;
    fields.forEach(field => {
        if (!document.getElementById(field).value) allFilled = false;
    });

    // If-else: Validation
    if (!allFilled || isNaN(weight) || isNaN(heightCm) || weight <= 0 || heightCm <= 0) {
        alert('Please fill out all fields with valid values.');
        return;
    }

    // Compute BMI
    const heightM = heightCm / 100;
    const bmi = +(weight / (heightM * heightM)).toFixed(1);

    let category, message, color;

    // Switch-case: Classify BMI
    switch (true) {
        case bmi < 18.5:
            category = 'Underweight'; color = '#5DADE2';
            message = 'Consider a balanced, calorie-sufficient diet.';
            break;
        case bmi < 25:
            category = 'Normal'; color = '#58D68D';
            message = 'Great! Keep up your healthy habits.';
            break;
        case bmi < 30:
            category = 'Overweight'; color = '#F5B041';
            message = 'Consider more physical activity and mindful eating.';
            break;
        default:
            category = 'Obese'; color = '#EC7063';
            message = 'We recommend consulting a healthcare provider.';
    }

    // Display Result
    showResult(name, bmi, category, message, color);

    // Record Submission (Includes all fields for the spreadsheet)
    recordSubmission({ name, age, sex, weight, heightCm, bmi, category });
});

function showResult(name, bmi, category, message, color) {
    const card = document.getElementById('resultCard');
    card.style.backgroundColor = color;
    card.innerHTML = `<h3>${name}</h3><p>BMI: ${bmi} (${category})</p><p>${message}</p>`;
    card.classList.remove('hidden');
}

function recordSubmission(record) {
    const url = 'https://script.google.com/macros/s/AKfycbws6SETmT9AbXS7MRuP0btaOtZVE1jlFi8uB_HnuALhKqn1e4_k--2RO1SvCoQHo8V3WA/exec';
    
    fetch(url, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(record)
    })
    .then(() => console.log('Submission sent!'))
    .catch(err => console.error('Could not record submission:', err));
}