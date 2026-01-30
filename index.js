let homeScore = 0
let guestScore = 0

function addHome1(){
    homeScore +=1
    let homeScoreEl = document.getElementById("home-score")
    homeScoreEl.textContent = homeScore   
}

function addHome2(){
    homeScore +=2
    let homeScoreEl = document.getElementById("home-score")
    homeScoreEl.textContent = homeScore   
}

function addHome3(){
    homeScore +=3
    let homeScoreEl = document.getElementById("home-score")
    homeScoreEl.textContent = homeScore
}


function addGuest1(){
    guestScore += 1
    let guestScoreEl = document.getElementById("guest-score") 
    guestScoreEl.textContent = guestScore
}

function addGuest2(){
    guestScore += 2
    let guestScoreEl = document.getElementById("guest-score") 
    guestScoreEl.textContent = guestScore
}

function addGuest3(){
    guestScore += 3
    let guestScoreEl = document.getElementById("guest-score") 
    guestScoreEl.textContent = guestScore
}