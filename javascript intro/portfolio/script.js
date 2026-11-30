const list = document.getElementById('rec-list');
const popup = document.getElementById('popup');

document.getElementById('rec-submit').addEventListener('click', function () {

    const name = document.getElementById('rec-name').value.trim();
    const msg = document.getElementById('rec-msg').value.trim();

    if (msg === '') {
        alert('Please enter a message first.');
        return;
    }

    // Create new recommendation
    const card = document.createElement('div');
    card.className = 'rec';
    card.textContent = '"' + msg + '"';

    const who = document.createElement('small');
    who.textContent = '- ' + (name || 'Anonymous');

    card.appendChild(who);

    // Add recommendation to list
    list.appendChild(card);

    // Clear form
    document.getElementById('rec-name').value = '';
    document.getElementById('rec-msg').value = '';

    // Show popup
    popup.style.display = 'flex';
});

// Popup OK button
document.getElementById('popup-ok').addEventListener('click', function () {
    popup.style.display = 'none';
});