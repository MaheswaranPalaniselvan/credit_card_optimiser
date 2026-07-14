# Quickstart Validation Guide: Credit Card Portfolio Manager

This guide defines the procedures to run and validate the application end-to-end in a local browser environment.

## Environment Setup & Running

Since the application is built entirely of client-side assets (HTML, CSS, and JS), it does not require any build tools or compiler chains.

1.  **Prerequisites**: A web browser (Google Chrome, Mozilla Firefox, or Safari) and a local development web server (e.g. Python's `http.server`, Live Server VSCode extension, or node static server).
2.  **Starting the server**:
    From the root directory of the application:
    ```bash
    # Option 1: Python web server
    python -m http.server 8000
    
    # Option 2: Node static server
    npx -y http-server -p 8000
    ```
3.  **Access the application**: Open your web browser and navigate to `http://localhost:8000`.

## Validation Scenarios

### Scenario 1: Initial Launch (Empty State)
1.  Clear browser cache/local storage data for `http://localhost:8000`.
2.  Open the page in the browser.
3.  **Expected Outcome**: The header shows a total credit limit of `$0.00`. The portfolio list shows a friendly placeholder graphic indicating "No cards in your portfolio. Add your first card above to get started."

### Scenario 2: Adding Valid Credit Cards
1.  Focus on the Card Name input, type `Chase Sapphire`.
2.  Focus on the Credit Limit input, type `15000`.
3.  Select "Visa" from the Network dropdown.
4.  Select "Sapphire" from the Theme dropdown.
5.  Click the "Add Card" button.
6.  **Expected Outcome**:
    *   The form fields clear automatically.
    *   A visual credit card is rendered in the portfolio list with a dark blue gradient theme, showing the name "Chase Sapphire", a Visa label, and limit `$15,000`.
    *   The total limit display at the top updates to `$15,000.00`.

### Scenario 3: Data Validation Guardrails
1.  Attempt to submit the form with an empty Card Name.
2.  **Expected Outcome**: The form block prevents submission, highlighting the field or showing a validation warning.
3.  Attempt to submit the form with a negative limit (e.g., `-500`).
4.  **Expected Outcome**: The browser's native number validation or the script input validation blocks the form submission, displaying an error message.

### Scenario 4: Browser Refresh Persistence
1.  Add a card named `Amex Gold` with a limit of `25000`, network `Amex`, and theme `Gold`.
2.  Verify the card appears on the screen and the total credit limit displays `$40,000.00` (including the card from Scenario 2).
3.  Refresh the browser tab.
4.  **Expected Outcome**: Both the `Chase Sapphire` and `Amex Gold` cards load instantly and remain rendered exactly as before. The total limit display shows `$40,000.00`.

### Scenario 5: Card Removal
1.  Click the delete button (`×`) on the `Chase Sapphire` card.
2.  **Expected Outcome**:
    *   The card element fades out and is removed from the DOM.
    *   The total limit display immediately drops to `$25,000.00`.
3.  Refresh the page again.
4.  **Expected Outcome**: Only the `Amex Gold` card remains on screen.
