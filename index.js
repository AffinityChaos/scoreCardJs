//function to update the scorecard
const homeScore = document.getElementById('home');
const guestScore = document.getElementById('guest');
const winningScore = 20;
function checkLeadingTeam() {
    if (parseInt(homeScore.textContent)>parseInt(guestScore.textContent)) {
        homeScore.style.color = '#F94F6D';
        guestScore.style.color = '#9AABD8';
    } else if (parseInt(homeScore.textContent)<parseInt(guestScore.textContent)) {
        guestScore.style.color = '#F94F6D';
        homeScore.style.color = '#9AABD8';
    } else {
        homeScore.style.color = '#9AABD8';
        guestScore.style.color = '#9AABD8';
    }
}
function resetScorecard() {
    homeScore.textContent = 0;
    guestScore.textContent = 0;
    homeScore.style.color = '#9AABD8';
    guestScore.style.color = '#9AABD8';
}
function winningTeam() {
    
    if (parseInt(homeScore.textContent) >= winningScore) {
        homeScore.style.color = '#F94F6D';
        guestScore.style.color = '#9AABD8';
        setTimeout(() => {
            alert('Home Team Wins!');
        }, 100);
        resetScorecard();
    } else if (parseInt(guestScore.textContent) >= winningScore) {
        guestScore.style.color = '#F94F6D';
        homeScore.style.color = '#9AABD8';
        setTimeout(() => {
            alert('Guest Team Wins!');
        }, 100);
        resetScorecard();
    }
}
function updateScorecard(score, scorecard) {
    console.log(score, scorecard);
    if (scorecard === 'home') {
        homeScore.textContent = parseInt(homeScore.textContent) + score;
        
    } else if (scorecard === 'guest') {
        guestScore.textContent = parseInt(guestScore.textContent) + score;
       
    }else{
        return;
    }
    checkLeadingTeam();
    winningTeam();
}
