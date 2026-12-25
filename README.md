
# Delivery Fee Calculator

## 1. Project Description

This project is a simple JavaScript program that calculates the delivery fee for an online store.

The program uses three inputs:
- Order total (GEL)
- Delivery distance (km)
- Membership status (true or false)

## 2. Delivery Rules

1. Members get free delivery.
2. Orders of 50 GEL or more get free delivery.
3. Otherwise, delivery costs 3 GEL plus 0.5 GEL for each kilometer.

## 3. Program Structure

The program consists of four main parts:

- Data: stores the input values.
- Calculation: calculates the delivery cost.
- Decision: uses if/else conditions to determine the delivery fee.
- Result: displays the final payment.

## 4. Test Cases

The program was tested with three different cases.

### Test 1 - Regular Customer

- Order Total: 42 GEL
- Distance: 6 km
- Member: false
- Expected Delivery Fee: 6 GEL
- Actual Delivery Fee: 6 GEL
- Final Total: 48 GEL
- Status: Passed

### Test 2 - Member Customer

- Order Total: 30 GEL
- Distance: 6 km
- Member: true
- Expected Delivery Fee: 0 GEL
- Actual Delivery Fee: 0 GEL
- Final Total: 30 GEL
- Status: Passed

### Test 3 - Large Order

- Order Total: 70 GEL
- Distance: 10 km
- Member: false
- Expected Delivery Fee: 0 GEL
- Actual Delivery Fee: 0 GEL
- Final Total: 70 GEL
- Status: Passed

## 5. Test Results Summary

| Test | Expected Result | Actual Result | Status |
|---|---|---|---|
| Test 1 | 48 GEL | 48 GEL | Passed |
| Test 2 | 30 GEL | 30 GEL | Passed |
| Test 3 | 70 GEL | 70 GEL | Passed |

All three test cases passed successfully.
The actual results matched the expected results.

## 6. Technologies Used

- JavaScript
- Node.js

## 7. How to Run

1. Open the project in Visual Studio Code.
2. Open the terminal.
3. Run the following command:

node delivery.js
