function processSearch() {
    // 1. Get the input field element and error display container
    const inputField = document.getElementById("rollNumberInput");
    const errorContainer = document.getElementById("errorText");
    
    // 2. Clean up the user input (remove extra spaces and make it uppercase)
    const hallTicket = inputField.value.trim().toUpperCase();

    // 3. Hide the error message initially
    errorContainer.style.display = "none";

    // 4. Map the Hall Ticket Numbers to your specific HTML files
    switch (hallTicket) {
        case "253TA04043":
            window.location.href = "result1.html";
            break;
            
        case "253TA04044":
            window.location.href = "result2.html";
            break;
            
        case "253TA04045":
            window.location.href = "result3.html";
            break;
            
        case "253TA04046":
            window.location.href = "result4.html";
            break;
            
        case "253TA04047":
            window.location.href = "result5.html";
            break;
            
        case "253TA04024":
            window.location.href = "result6.html";
            break;
            
        case "":
            // Handle empty input field case
            errorContainer.textContent = "Please enter a Roll Number.";
            errorContainer.style.display = "block";
            break;
            
        default:
            // Handle if a number is typed but it's not matching your files
            errorContainer.textContent = "Result sheet not found for this Roll Number.";
            errorContainer.style.display = "block";
            break;
    }
}