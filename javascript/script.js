const API_KEY = "3305db925bd34eed8b001e5a24b33837" ;
const url = "https://newsapi.org/v2/everything?q=" ;

window.addEventListener("load" , () => fetchNews("india"));

function reload (){
    window.location.reload();
}

async function fetchNews (query) {
    const res = await fetch(`${url}${query}&apiKey=${API_KEY}`);
    const data = await res.json();
    bindData(data.articles);
}

function bindData (articles) {
    const cardsContainer = document.getElementById("cards-container");
    const newsCardTemplate = document.getElementById("template-news-card");

    cardsContainer.innerHTML = '';

    articles.forEach((article) => {
        if(!article.urlToImage) return ;
        const cardClone = newsCardTemplate.content.cloneNode(true);
        fillDataInCard(cardClone, article);
        cardsContainer.appendChild(cardClone);
    });
}

function fillDataInCard (cardClone, article){
    const newsImage = cardClone.querySelector("#news-img");
    const newTitle = cardClone.querySelector("#news-title");
    const newSource = cardClone.querySelector("#news-source");
    const newDescription = cardClone.querySelector("#news-desc");

    newsImage.src = article.urlToImage;
    newTitle.innerHTML = article.title;
    newDescription.innerHTML = article.description;

    const date = new Date(article.publishedAt).toLocaleString("en-US", {
        timeZone : "Asia/Jakarta"
    });

    newSource.innerHTML = (`${article.source.name} ${date}`);

    cardClone.firstElementChild.addEventListener("click", () => {
        window.open(article.url, "_blank");
    });
}

let curSelectedItem = null ;
function onNavClick(id){
    fetchNews(id);
    const navItem = document.getElementById(id);
    curSelectedItem?.classList.remove('active');
    curSelectedItem = navItem ;
    curSelectedItem.classList.add('active');
}

const searchText = document.getElementById("search-text");
const searchButton = document.getElementById("search-button");

searchButton.addEventListener("click", () => {
    const query = searchText.value;
    if(!query) return;
    fetchNews(query);
    curSelectedItem?.classList.remove('active');
    curSelectedItem = null ;
});



