// console.log("First message");
// setTimeout(() => {
//     console.log("Second message (after 2 seconds)");
// }, 2000);
// console.log("Third message");

// fetch("https://bored-api.appbrewery.com/random")
// .then(response => response.json())
// .then(data => {
//     console.log("Here's your advice:", data.slip.advice);
// })
// .catch(error => console.error("Error:", error));

// async function getAdvice(){
//     try{
//         let response = await fetch("https://api.adviceslip.com/advice");
//         let data = await response.json();
//         console.log("Here's your advice:", data.slip.advice);
//     }catch (error){
//         console.error("Error:", error);
//     }
// }
// getAdvice();

async function getDog(){
    try{
        let response = await fetch("https://dog.ceo/api/breeds/image/random");
        let data = await response.json();
        document.getElementById("Dog").src = data.message;
    }catch (error){
        console.error("Error:", error);
    }
}