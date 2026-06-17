// Function for standard add to cart popup alert
function addToCart(productName) {
    alert("✨ Wonderful Choice! '" + productName + "' has been successfully added to your cart. ✨");
}

// Dynamic Sorting Functionality
function sortProducts() {
    const grid = document.getElementById('productGrid');
    const cards = Array.from(grid.getElementsByClassName('product-card'));
    const sortValue = document.getElementById('priceSort').value;

    cards.sort((a, b) => {
        const priceA = parseFloat(a.getAttribute('data-price'));
        const priceB = parseFloat(b.getAttribute('data-price'));
        const indexA = parseInt(a.getAttribute('data-index'));
        const indexB = parseInt(b.getAttribute('data-index'));

        if (sortValue === 'lowToHigh') {
            return priceA - priceB;
        } else if (sortValue === 'highToLow') {
            return priceB - priceA;
        } else {
            // 'featured' returns it to the original layout order
            return indexA - indexB;
        }
    });

    // Clear the current grid layout and re-render the sorted array elements
    grid.innerHTML = '';
    cards.forEach(card => grid.appendChild(card));
}