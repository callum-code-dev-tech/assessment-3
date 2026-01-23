let browniePoints = 0;
let pps = 1;

const browniePointsDisplay = document.getElementById("browniePoints");
const ppsDisplay = document.getElementById("pps");
const image = document.querySelector("img")
const chocoChips = document.querySelector(".chocoChips")

browniePointsDisplay.innerText = browniePoints

image.addEventListener("click", function () {
    browniePoints++;
    browniePointsDisplay.innerText = browniePoints
    console.log(browniePoints)
});

setInterval(function(){
    browniePoints++
    browniePointsDisplay.innerText = browniePoints
}, 1000)

chocoChips.addEventListener("click", () =>
    {const chips = document.createElement("img");
        chips.src = "https://static.vecteezy.com/system/resources/thumbnails/048/875/335/small_2x/3d-milk-chocolate-chips-or-chocolate-morsels-scattered-in-the-air-3d-illustration-png.png";
        chips.className ="choco chips";
        document.body.append(chips);
        setTimeout(() => 
        {chips.remove();
    }, 1000);
});

async function fetchData() {
    
}