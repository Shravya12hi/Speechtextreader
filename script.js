document.getElementById('read-btn').addEventListener('click', function() {
    const text = document.getElementById('text-input').value;
    
    if (text.trim() === '') {
        alert('Please enter some text to read!');
        return;
    }

    const speech = new SpeechSynthesisUtterance(text);
    speech.pitch = 1;   // 0 to 2
    speech.rate = 1;    // 0.1 to 10
    speech.volume = 1;  // 0 to 1

    window.speechSynthesis.speak(speech);
});
