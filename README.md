# Mapeau Internship Exercises

This repository contains my solutions for the technical exercises requested by mapeau.ma as part of their ReactJS internship recruitment process.

## Exercise 1 - Firestore NoSQL Structure

![Class Diagram](class-diagram.png)

- Created a class diagram (`class-diagram.svg`) showing the relationships between system entities.
- Designed a Firestore database structure in JSON format for managing skin diagnostics.
- Includes collections for users and professional users with nested diagnostics.

## Exercise 2 - Mathematics

- Matrix multiplication result explained in `matrix-multiplication.md`.
- Linear regression implementation in TypeScript (`linear-regression.ts`).
### How to Run

To run the linear regression exercise:

```bash
# Install TypeScript if you haven't already
npm install -g typescript

# Compile and run the TypeScript file
tsc linear-regression.ts && node linear-regression.js
```

The program will output:
- The calculated slope and y-intercept of the best fit line
- The linear equation
- A prediction for x = 25

Feel free to review the files for details.
