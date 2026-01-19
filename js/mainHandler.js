import { validateInput } from './validationModule.js';
import { displayOutput, clearErrors, displayErrors } from './displayModule.js';

document.addEventListener('DOMContentLoaded', () => {
    console.log("Main Handler: DOM content loaded. Initializing application.");
    const form = document.getElementById('userInfoForm');

    form.addEventListener('submit', (event) => {
        event.preventDefault(); 
        console.log("Main Handler: Form submission detected.");

        clearErrors();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const age = document.getElementById('age').value;

        console.log(`Main Handler: Captured input - Name: "${name}", Email: "${email}", Age: "${age}"`);

        const errors = validateInput(name, email, age);

        if (Object.keys(errors).length === 0) {
            console.log("Main Handler: Input is valid. Proceeding to display.");
             displayOutput({ name, email, age });
            form.reset(); 
            console.log("Main Handler: Form reset and data displayed.");
        } else {
            console.log("Main Handler: Input is invalid. Displaying errors.");
            displayErrors(errors);
        }
    });
    console.log("Main Handler: Form event listener attached.");
});
