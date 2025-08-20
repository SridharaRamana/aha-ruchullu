// Animation for restaurant name
document.addEventListener("DOMContentLoaded", () => {
    let restaurantName = document.getElementById("restaurant-name");
    let text = restaurantName.innerText;
    restaurantName.innerHTML = '';
    for (let i = 0; i < text.length; i++) {
        let span = document.createElement('span');
        span.innerText = text[i];
        span.style.opacity = 0;
        restaurantName.appendChild(span);
        setTimeout(() => {
            span.style.transition = 'opacity 0.3s ease';
            span.style.opacity = 1;
        }, i * 150);
    }

    // Scroll effect for letter by letter animation
    setTimeout(() => {
        restaurantName.style.transition = 'opacity 2s ease';
        restaurantName.style.opacity = 1;
    }, text.length * 150);
});

// Order food function
function orderFood(dishName) {
    alert(`You have selected ${dishName}. Please call 9014721148 to confirm your order.`);
    sendSMS(dishName);
}

// Backend integration logic for sending SMS (stub)
function sendSMS(dishName) {
    // Here, you'd integrate with an SMS gateway, like Twilio or another API
    // Example using a mock function
    console.log(`SMS sent to 9014721148: ${dishName} ordered.`);
}
