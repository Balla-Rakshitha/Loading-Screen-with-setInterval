<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Loading Screen Simulation</title>
</head>
<body>

  <h2>Loading Simulation Using setInterval</h2>
  <p id="output"></p>

  <script>
    const output = document.getElementById("output");

    let count = 0;

    // Start interval: print "Loading..." every 1 sec
    const loader = setInterval(() => {
      output.innerHTML += "Loading...<br>";
      count++;

      // After 5 seconds → stop interval
      if (count === 5) {
        clearInterval(loader);
        output.innerHTML += "Loaded successfully!";
      }
    }, 1000);
  </script>

</body>
</html>
