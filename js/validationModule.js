    export const validateInput = (name, email, age) => {
    console.log("Validation Module: Starting validation...");
    const errors = {};

    if (!name || name.trim() === '') {
        errors.name = "Name cannot be empty.";
        console.log("Validation Module: Name validation failed.");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        errors.email = "Please enter a valid email address.";
        console.log("Validation Module: Email validation failed.");
    }

    if (!age || isNaN(age) || age < 1 || age > 120) {
        errors.age = "Age must be a number between 1 and 120.";
        console.log("Validation Module: Age validation failed.");
    }

    if (Object.keys(errors).length === 0) {
        console.log("Validation Module: All inputs are valid.");
    } else {
        console.log("Validation Module: Validation completed with errors.", errors);
    }
    
    return errors;
};