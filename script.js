const quotes = [

{
text:"Success is not final, failure is not fatal.",
author:"Winston Churchill"
},

{
text:"Dream big and dare to fail.",
author:"Norman Vaughan"
},

{
text:"The future depends on what you do today.",
author:"Mahatma Gandhi"
},

{
text:"Never give up.",
author:"Anonymous"
}

];

function newQuote(){

let random =
Math.floor(Math.random()*quotes.length);

document.getElementById("quote").innerHTML =
quotes[random].text;

document.getElementById("author").innerHTML =
"- " + quotes[random].author;

}