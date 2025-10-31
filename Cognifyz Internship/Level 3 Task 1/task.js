function openImage(src) {
            document.getElementById("popup-img").src = src;
            document.getElementById("popup").style.display = "flex";
        }

        function closeImage() {
            document.getElementById("popup").style.display = "none";
        }