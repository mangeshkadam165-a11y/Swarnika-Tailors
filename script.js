document.getElementById("orderForm").addEventListener("submit", function(event){

    event.preventDefault();

    document.getElementById("successMessage").innerHTML =
    "✅ Your Order Has Been Submitted Successfully!";

});