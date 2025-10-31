let btn = document.getElementById("colorBtn");

    btn.addEventListener("click", function() {
      let randomColor = "#" + Math.floor(Math.random()*16777215).toString(16);
      btn.style.backgroundColor = randomColor;
    });