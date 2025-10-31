function addNumbers() {
      const n1 = parseFloat(document.getElementById("num1").value);
      const n2 = parseFloat(document.getElementById("num2").value);
      const sum = n1 + n2;
      document.getElementById("result").textContent = "Result: " + sum;
    }