/**Doc
 -The program calculates the "line of best fit" for 20 data points using statistical analysis.
 -It calculates which line best fits all points on average,
 -and then uses it to predict for new x values.
 */
type Point = {
  x: number;
  y: number;
};

const data: Point[] = [
  { x: 1, y: 6 },
  { x: 2, y: 7.2 },
  { x: 3, y: 8.3 },
  { x: 4, y: 10.5 },
  { x: 5, y: 11 },
  { x: 6, y: 12.8 },
  { x: 7, y: 15 },
  { x: 8, y: 16.1 },
  { x: 9, y: 17.9 },
  { x: 10, y: 18.5 },
  { x: 11, y: 21 },
  { x: 12, y: 22.3 },
  { x: 13, y: 23.9 },
  { x: 14, y: 25.1 },
  { x: 15, y: 27 },
  { x: 16, y: 28.2 },
  { x: 17, y: 30.5 },
  { x: 18, y: 31 },
  { x: 19, y: 33.3 },
  { x: 20, y: 34 },
];
/**
 * Performs linear regression on a set of points to find the best fit line.
 * Uses the least squares method to calculate the slope and y-intercept.
 * @param points An array of Point objects containing x and y coordinates
 * @returns An object containing the slope (m) and y-intercept (b) of the best fit line
 */
function linearRegression(points: Point[]): { m: number; b: number } {
  const n = points.length;
  if (n === 0) {
    return { m: 0, b: 0 };
  }

  let sumX = 0;
  let sumY = 0;
  let sumXY = 0;
  let sumX2 = 0;

  for (const point of points) {
    /**
     * Initialize variables
     * sumX: sum of all x values,
     *  sumY: sum of all y values,
     *  sumXY: sum of all x*y values,
     *  sumX2: sum of all x^2 values.
     */
    sumX += point.x;
    sumY += point.y;
    sumXY += point.x * point.y;
    sumX2 += point.x * point.x;
  }
  /**
   * Slope (m):(n×Σ(xy) - Σ(x)×Σ(y)) / (n×Σ(x²) - (Σ(x))²)
   * Intercept (b): (Σ(y) - m×Σ(x)) / n
   */
  const m = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);

  const b = (sumY - m * sumX) / n;

  return { m, b };
}

const result = linearRegression(data);

console.log(`Linear regression results:`);
console.log(`Slope (m): ${result.m.toFixed(4)}`);
console.log(`Y-intercept (b): ${result.b.toFixed(4)}`);
console.log(
  `\nThe best fit line equation is: y = ${result.m.toFixed(4)}x + ${result.b.toFixed(4)}`,
);

const x_prediction = 25;
const y_prediction = result.m * x_prediction + result.b;
console.log(
  `\nFor x = ${x_prediction}, the predicted value of y is: ${y_prediction.toFixed(4)}`,
);
