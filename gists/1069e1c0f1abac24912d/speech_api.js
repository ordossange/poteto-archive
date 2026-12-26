speechSynthesis.getVoices().forEach(function(voice) { 
    var name = voice.name, 
        speech = new SpeechSynthesisUtterance("Hello, my name is " + name);
    speech.voice = voice;
    speechSynthesis.speak(speech);
});