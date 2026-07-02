1.
In the provided code, we’ve imported the function brainstormDinner(). This function expects no arguments and returns a new promise with a resolved value of a string representing a meal. (You can look at the code for this function by navigating to the library.js file.)

Look at the nativePromiseDinner() function in app.js. Take a moment to understand this function and predict its expected outcome. In the next step, you’ll be recreating its functionality using async...await rather than native promises.

It’s not necessary to execute the nativePromiseDinner() function, but if you’d like to, check out the hint for some guidance. Press “Check Work” when you’re ready to move on to the next step.

Checkpoint 2 Passed
2.
Fill in the body of the announceDinner() function so that it has the same functionality as nativePromiseDinner(). It should wait for the promise returned from brainstormDinner() to resolve, and then log a string to the console in the same format as did nativePromiseDinner(). You’ll need to use the await operator inside your function.

When you’re ready, check your work to move on to the next step.

Checkpoint 3 Passed
3.
At the bottom of app.js, beneath the function declaration, invoke the announceDinner() function.

Checkpoint 4 Passed
4.
In the terminal type node app.js and press enter to execute your code.

Be sure to click “Check Work” after running the command to pass this checkpoint and move on to the next exercise.