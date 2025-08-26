
  const greetingElement = document.getElementById("gudmorning");

  const now = new Date();
  const hour = now.getHours();

  let greeting = "";

  if (hour >= 5 && hour < 12) {
    greeting = "Good Morning 🌞";
  } else if (hour >= 12 && hour < 17) {
    greeting = "Good Afternoon ☀️";
  } else if (hour >= 17 && hour < 21) {
    greeting = "Good Evening 🌇";
  } else {
    greeting = "Good Night 🌙";
  }

  greetingElement.textContent = greeting;


 // Header load karna
  

   