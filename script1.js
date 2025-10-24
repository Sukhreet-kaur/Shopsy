$(document).ready(function () {
    let badge = $('#badge');

    // Function to update the price of a single item
    function updateItemPrice(row) {
        let priceElement = row.find('.price');
        let basePrice = parseFloat(priceElement.attr('data-price')) || 0; // Use data-price directly
        let quantity = parseInt(row.find('.quantity').val()) || 1;
        let newPrice = basePrice * quantity;
        console.log('Base Price from data-price:', basePrice, 'Quantity:', quantity, 'New Price:', newPrice); // Debug log
        priceElement.text(`Rs.${newPrice.toFixed(2)}`);
    }

    // Function to update the total price
    function updateTotalPrice() {
        let total = 0;
        $('.bill .row').each(function () {
            let priceText = $(this).find('.price').text().trim();
            let priceValue = parseFloat(priceText.replace('Rs.', '').replace(/[^0-9.]/g, '')) || 0; // Improved parsing
            console.log('Price Text:', priceText, 'Parsed Price Value:', priceValue); // Debug log
            total += priceValue;
        });
        console.log('Total:', total); // Debug log
        $('#cart-total').text(`Rs.${isNaN(total) ? '0.00' : total.toFixed(2)}`);
    }

    // Function to clear the cart
    function clearCart() {
        $('.bill').empty(); // Remove all cart items
        badge.text('0'); // Reset badge count
        $('#cart-total').text('Rs.0.00'); // Reset total price
    }

    // Handle Add to Cart
    $('.addcart').on('click', function (e) {
        e.preventDefault();
        let login = $('.login1').text();

        if (login === "Login") {
            alert("Before shopping please sign-in");
            return;
        }

        // Increment badge (for unique items)
        badge.text(parseInt(badge.text()) + 1);

        let cardBody = $(this).closest('.card-body');
        let productName = cardBody.find('.card-title').text();
        let productPriceText = cardBody.find('.price').text().trim(); // Ensure no extra spaces
        console.log('Original Price Text:', productPriceText); // Debug log

        // Use substring to extract price after "Rs. " (index 3)
        let basePrice = parseFloat(productPriceText.substring(3)) || 0; // Start from index 3 (after "Rs. ")
        console.log('Parsed Base Price:', basePrice); // Debug log

        // Check if product already exists in cart
        let existingRow = $('.bill .row').find('.product-name').filter(function () {
            return $(this).text() === productName;
        }).closest('.row');

        if (existingRow.length > 0) {
            let qtyInput = existingRow.find('.quantity');
            qtyInput.val(parseInt(qtyInput.val()) + 1);
            updateItemPrice(existingRow);
        } else {
            // Create new cart item
            let newItem = `<div class="row mt-2 align-items-center">
                <div class="col product-name fw-semibold">${productName}</div>
                <div class="col d-flex align-items-center gap-2">
                    <button class="btn btn-primary btn-sm minus">-</button>
                    <input type="text" value="1" class="form-control text-center quantity" style="width:50px;" readonly>
                    <button class="btn btn-primary btn-sm plus">+</button>
                </div>
                <div class="col price fw-bold" data-price="${basePrice}">Rs.${basePrice.toFixed(2)}</div>
            </div>`;
            $('.bill').append(newItem);
        }

        updateItemPrice($('.bill .row:last')); // Ensure initial price is set
        updateTotalPrice();
        alert("Your item has been successfully added to cart");
    });

    // Handle Quantity Increase
    $('.bill').on('click', '.plus', function () {
        let row = $(this).closest('.row');
        let qtyInput = row.find('.quantity');
        let currentValue = parseInt(qtyInput.val()) || 1;
        qtyInput.val(currentValue + 1);
        updateItemPrice(row);
        updateTotalPrice();
    });

    // Handle Quantity Decrease
    $('.bill').on('click', '.minus', function () {
        let row = $(this).closest('.row');
        let qtyInput = row.find('.quantity');
        let currentValue = parseInt(qtyInput.val()) || 1;
        if (currentValue > 1) {
            qtyInput.val(currentValue - 1);
            updateItemPrice(row);
            updateTotalPrice();
        }
    });

    // Handle Checkout Modal
    $('#exampleModal').on('show.bs.modal', function (e) {
        // This runs when the modal is about to be shown
        console.log('Modal is opening');
    });

    $('#exampleModal').on('hidden.bs.modal', function (e) {
        // This runs after the modal is closed
        clearCart();
        console.log('Modal closed, cart cleared');
        alert("Checkout successful! Cart has been cleared.");
    });

    // Handle Login
    $('#saveLogin').on('click', function () {
        let username = $('.username').val();
        let phone = $('.userPhone').val();
        if (username && phone) {
            $('.login1').text('Logged In');
            $('#exampleModalLong').modal('hide');
        } else {
            alert('Please enter both username and phone number');
        }
    });
});