function startApp() {
  // 🔐 Login
  let username = prompt("Enter username (admin or user):");
  let password = prompt("Enter password (1234):");

  if ((username === "admin" || username === "user") && password === "1234") {
    alert("✅ Login successful! Welcome, " + username + "!");
  } else {
    alert("❌ Invalid credentials. Program stopped.");
    return;
  }

  // ☕ Coffee Order
  let name = prompt("What is your name?");
  let age = Number(prompt("How old are you?"));
  let coffeeType = prompt(
    "What coffee do you want? (espresso / latte / cappuccino)"
  ).toLowerCase();
  let quantity = Number(prompt("How many cups would you like?"));

  let pricePerCup = 0;

  if (coffeeType === "espresso") {
    pricePerCup = 2.5;
  } else if (coffeeType === "latte") {
    pricePerCup = 3.5;
  } else if (coffeeType === "cappuccino") {
    pricePerCup = 4.0;
  } else {
    alert("Invalid coffee type entered!");
    return;
  }

  // 💵 Price calculation
  let originalTotal = pricePerCup * quantity;
  let discount = 0;

  if (age < 18 || age > 60) {
    discount = originalTotal * 0.1; // 10% discount
  }

  let finalTotal = originalTotal - discount;

  // 💰 Tip and Split
  let split = Number(
    prompt("How many people are splitting the bill? (1, 2, or 3)")
  );
  let tipPercent = Number(prompt("Enter tip percentage (0, 5, 10, or 15):"));

  let tipAmount = finalTotal * (tipPercent / 100);
  let totalWithTip = finalTotal + tipAmount;
  let eachPay = totalWithTip / split;

  // 🧾 Final Output
  alert(
    "Hello " +
      name +
      "!\n" +
      "You ordered " +
      quantity +
      " " +
      coffeeType +
      "(s).\n" +
      "Original total: $" +
      originalTotal.toFixed(2) +
      "\n" +
      "Discount: $" +
      discount.toFixed(2) +
      "\n" +
      "Tip: $" +
      tipAmount.toFixed(2) +
      "\n" +
      "Total with Tip: $" +
      totalWithTip.toFixed(2) +
      "\n" +
      "Split between " +
      split +
      " people: $" +
      eachPay.toFixed(2) +
      " each"
  );
}
