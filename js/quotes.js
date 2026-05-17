const quotes=[
    {
        quote: "吾輩は猫である。名前はまだ無い。",
        author: "~~ 나쓰메 소세키 《나는 고양이로소이다》|"
    },
    {
        quote: "Whether you like it or not, a cat is a cat.",
        author: "~~ 에린 헌터 《전사들 (Warriors)》|"
    },
    {
        quote:"우리집고양이이름고양이",
        author:"~~ 박긴호 《고냥고냥고냥이 (cat)》|",
    }
];

const quote = document.querySelector("#quote span:first-child");
const author = document.querySelector("#quote span:last-child");

const todaysQuote = quotes[Math.floor(Math.random()*quotes.length)];

quote.innerText = todaysQuote.quote;
author.innerText = todaysQuote.author;
