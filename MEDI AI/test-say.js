const say = require('say');

// Simple test
say.speak("Hello! MediBot is ready to talk.");

// You can also set voice and speed (Windows may ignore voice setting)
say.speak("This is a slower voice test.", 'Microsoft David Desktop', 0.75);
