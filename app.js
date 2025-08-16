"use strict"
let API_KEY = "YJ7CuCxFSrLoPi04UKOyQx6DmD2GwpcFwvVfq8O2Dc1HkzpQLVvxgtsN";

let searchInput = document.querySelector(".search-input");
let searchBtn = document.querySelector(".search-btn");
let displayImages = document.querySelector(".display-images");

let textInput = "";

async function getAPI() {
    let response = await fetch(`https://api.pexels.com/v1/curated`, {
        method: "GET",
        headers: {
            Authorization: API_KEY,
            Accept: "application/json",
        }
    })
    let data = await response.json();
    defaultImages(data.photos);
}
getAPI();

function defaultImages(images) {
    images.forEach(image => {
        let info = document.createElement("div");
        info.classList.add("img");
        info.innerHTML = `
                    <img src="${image.src.large}" alt="">
                <h3>${image.photographer}</h3>
        `

        displayImages.appendChild(info)
    });
}


searchInput.addEventListener('input', () => {
    textInput = searchInput.value;
    console.log(textInput);
})

searchBtn.addEventListener('click', async () => {
    let api = await fetch(`https://api.pexels.com/v1/search?query=${textInput}`, {
        headers: {
            Authorization: API_KEY,
            Accept: "application/json",
        }
    })
    let data = await api.json()
    displayImages.innerHTML = ""
    defaultImages(data.photos);

})