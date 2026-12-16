const jsonData = {
    title: "MyPhone 16",
    desciption: "The latest smartphone with cutting-edge features.",
    button1: "RS250000",
    button2: "Buy Now",
    button3: "Add to Cart",
    image: "https://example.com/myphone16.jpg"
};

const dataReadyToStore = JSON.stringify(jsonData);

localStorage.setItem("myNewData", dataReadyToStore);
localStorage.setItem("myName", "Hiteshi Parihar");
localStorage.setItem("Your Name", "Prince");

  

const getLSData = localStorage.getItem("myNewData");

document.querySelector("body").appendChild((document.createElement("div").innerText = getLSData));

function PasswordVisiblity () {
    const IN = document.getElementById("password");
    IN