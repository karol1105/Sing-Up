document.addEventListener('DOMContentLoaded', function() {
    const btnSwitch = document.getElementById('btn-switch');
    const card = document.getElementById('card');
    
    btnSwitch.addEventListener('change', function() {
        if(this.checked) {
            card.classList.add('flipped');
        } else {
            card.classList.remove('flipped');
        }
    });
});