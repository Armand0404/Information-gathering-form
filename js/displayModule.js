    export const displayOutput = (data) => {
    console.log("Display Module: Displaying output...");
    const outputContainer = document.getElementById('outputDisplay');

    document.getElementById('outputName').textContent = `Name: ${data.name}`;
    document.getElementById('outputEmail').textContent = `Email: ${data.email}`;
    document.getElementById('outputAge').textContent = `Age: ${data.age}`;

    outputContainer.style.display = 'block'; 

    console.log("Display Module: Output displayed successfully.");
};

export const clearErrors = () => {
    console.log("Display Module: Clearing previous error messages.");
    document.getElementById('nameError').textContent = '';
    document.getElementById('emailError').textContent = '';
    document.getElementById('ageError').textContent = '';
};

export const displayErrors = (errors) => {
    console.log("Display Module: Displaying error messages.");
    if (errors.name) {
        document.getElementById('nameError').textContent = errors.name;
    }
    if (errors.email) {
        document.getElementById('emailError').textContent = errors.email;
    }
    if (errors.age) {
        document.getElementById('ageError').textContent = errors.age;
    }
};