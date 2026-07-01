const searchInput = document.getElementById("searchInput");
const items = document.querySelectorAll("#itemList .list-group-item");
const noResult = document.getElementById("noResult");

searchInput.addEventListener("input", function () {

    const value = this.value.trim().toLowerCase();
    let visibleItems = 0;

    items.forEach(item => {

        const text = item.textContent.toLowerCase();

        if (text.includes(value)) {
            item.style.display = "";
            visibleItems++;
        } else {
            item.style.display = "none";
        }

    });

    noResult.classList.toggle("d-none", visibleItems > 0);

});