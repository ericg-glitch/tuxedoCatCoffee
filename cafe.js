"use strict";

// Create a helper function to get elements by selector
const getElement = selector => document.querySelector(selector);

// Get product info based on image src
// Check product name in src and return corresponding product object and price
const getSelectedProduct = src => {
    if (src.includes("espresso")) {
        return { name: "Espresso", price: 2.95 };
    } else if (src.includes("latte")) {
        return { name: "Latte", price: 3.95 };
    } else if (src.includes("cappuccino")) {
        return { name: "Cappuccino", price: 3.45 };
    } else if (src.includes("coffee")) {
        return { name: "Coffee", price: 1.95 };
    } else if (src.includes("biscotti")) {
        return { name: "Biscotti", price: 2.95 };
    } else if (src.includes("scone")) {
        return { name: "Scone", price: 2.95 };
    }
};

// Wait for the DOM to load before running the script to prevent errors when trying to access elements that may not be loaded yet
document.addEventListener("DOMContentLoaded", () => {

    // Store the running total of the order in a variable
    let total = 0;

    // Get all menu item images, the order list element, and the total display element
    const images = document.querySelectorAll("#menu img");
    const orderList = getElement("#order");
    const totalDisplay = getElement("#total");

    // Format money to dollars ($)
    const formatCurrency = num => "$" + num.toFixed(2);

    // Loop through all images
    images.forEach(img => {

        // Hover effects: show info image on mouseover, revert to original image on mouseout
        img.addEventListener("mouseover", () => {
            img.src = img.id; // Show info image
        });

        // Mouseover event to show info image
        img.addEventListener("mouseout", () => {
            // Go back to original image
            img.src = img.src.replace("_info", "");
        });

        // Click event to add item to order list and update total
        img.addEventListener("click", (e) => {
            e.preventDefault();

            // Get the product info based on the image src
            const product = getSelectedProduct(img.src);

            // Create a new option element for the order list with the product name and price
            const option = document.createElement("option");
            option.text = `${formatCurrency(product.price)} - ${product.name}`;
            orderList.add(option);

            // Update the total price and display it
            total += product.price;
            totalDisplay.textContent = "Total: " + formatCurrency(total);
        });
    });

    // Place order button
    getElement("#place_order").addEventListener("click", () => {
        window.location.href = "checkout.html";
    });

    // Clear order button
    getElement("#clear_order").addEventListener("click", () => {
        orderList.innerHTML = "";
        total = 0;
        totalDisplay.textContent = "";
    });

});