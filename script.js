let votes = {
    cat1: 0,
    cat2: 0
};

function vote(catNumber) {
    const catKey = `cat${catNumber}`;
    votes[catKey]++;
    
    updateDisplay();
    animateCat(catNumber);
    updateWinner();
    
    localStorage.setItem('catVotes', JSON.stringify(votes));
}

function updateDisplay() {
    document.getElementById('votes1').textContent = `${votes.cat1} ${votes.cat1 === 1 ? 'voto' : 'votos'}`;
    document.getElementById('votes2').textContent = `${votes.cat2} ${votes.cat2 === 1 ? 'voto' : 'votos'}`;
    document.getElementById('totalVotes').textContent = votes.cat1 + votes.cat2;
}

function animateCat(catNumber) {
    const catCard = document.getElementById(`cat${catNumber}`);
    catCard.classList.add('pulse-animation');
    
    setTimeout(() => {
        catCard.classList.remove('pulse-animation');
    }, 600);
}

function updateWinner() {
    const cat1Card = document.getElementById('cat1');
    const cat2Card = document.getElementById('cat2');
    
    cat1Card.classList.remove('winner');
    cat2Card.classList.remove('winner');
    
    if (votes.cat1 > votes.cat2 && votes.cat1 > 0) {
        cat1Card.classList.add('winner');
    } else if (votes.cat2 > votes.cat1 && votes.cat2 > 0) {
        cat2Card.classList.add('winner');
    }
}

function loadVotes() {
    const savedVotes = localStorage.getItem('catVotes');
    if (savedVotes) {
        votes = JSON.parse(savedVotes);
        updateDisplay();
        updateWinner();
    }
}

window.addEventListener('load', loadVotes);