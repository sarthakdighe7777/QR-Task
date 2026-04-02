const inquirer = require('inquirer').default;
const QRCode = require('qrcode');
const fs = require('fs');

// Prompt user for input
inquirer.prompt([
{
    type: 'input',
    name: 'data',
    message: 'Enter the data for QR Code:'
}
])
.then((answers) => {

    const userInput = answers.data;

    // Validation
    if (!userInput || userInput.trim() === "") {
        console.log("Error: Input cannot be empty");
        return;
    }

    // File name based on user input
    const fileName = userInput.replace(/[^a-z0-9]/gi, '_').toLowerCase();

    // Generate QR Code
    QRCode.toFile(`${fileName}.png`, userInput, function (err) {
        if (err) {
            console.log("Error generating QR Code:", err);
        } else {
            console.log("QR Code generated successfully!");
            console.log(`Saved as ${fileName}.png`);
        }
    });

})
.catch((error) => {
    console.log("Error:", error);
});
