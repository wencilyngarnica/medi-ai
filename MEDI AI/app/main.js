const input = document.querySelector(".chat-box-footer input");
const button = document.querySelector(".chat-box-footer button");
const chatBody = document.querySelector(".chat-box-body");
const fontSelect = document.getElementById("fontSelect");
const darkModeBtn = document.getElementById("darkModeToggle");
const fontSizeSlider = document.getElementById("fontSizeSlider");
const fontSizeValue = document.getElementById("fontSizeValue");
const apiEndpointInput = document.getElementById("apiEndpoint");
const saveApiButton = document.getElementById("saveApi");
const logoutButton = document.getElementById("logoutButton");
const mainForm = document.getElementById("mainForm");
const contactName = document.getElementById("contactName");
const contactEmail = document.getElementById("contactEmail");
const contactMessage = document.getElementById("contactMessage");
const contactSendButton = document.getElementById("contactSendButton");
const authSection = document.getElementById("authSection");
const appSection = document.getElementById("appSection");
const loginButton = document.getElementById("loginButton");
const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const loginMessage = document.getElementById("loginMessage");
const registerButton = document.getElementById("registerButton");
const registerName = document.getElementById("registerName");
const registerEmail = document.getElementById("registerEmail");
const registerPassword = document.getElementById("registerPassword");
const registerConfirmPassword = document.getElementById("registerConfirmPassword");
const registerMessage = document.getElementById("registerMessage");
const switchToRegister = document.getElementById("switchToRegister");
const switchToLogin = document.getElementById("switchToLogin");
const chatHeader = document.getElementById("chatHeader");
const greetingIcon = document.getElementById("greetingIcon");
const greetingText = document.getElementById("greetingText");
const musicToggle = document.getElementById("musicToggle");
const backgroundMusic = document.getElementById("backgroundMusic");
const chatStatus = document.getElementById("chatStatus");
const toggleSpeechBtn = document.getElementById("toggleSpeechBtn");
const voiceGenderSelect = document.getElementById("voiceGenderSelect");
const contactStatus = document.getElementById("contactStatus");

let apiUrl = apiEndpointInput?.value?.trim() || "http://localhost:3000/api/chat";
let isSpeechEnabled = localStorage.getItem("speechEnabled") === "true";
let speechVoiceGender = localStorage.getItem("speechVoiceGender") || "female";
let availableVoices = [];

function updateSpeechButton() {
  if (!toggleSpeechBtn) return;
  toggleSpeechBtn.textContent = isSpeechEnabled ? "TTS On" : "TTS Off";
  toggleSpeechBtn.style.background = isSpeechEnabled ? "#059669" : "#2563eb";
}

function setSpeechEnabled(enabled) {
  isSpeechEnabled = enabled;
  localStorage.setItem("speechEnabled", enabled ? "true" : "false");
  updateSpeechButton();
  if (!enabled && 'speechSynthesis' in window && speechSynthesis.speaking) {
    speechSynthesis.cancel();
  }
}

function setSpeechVoiceGender(gender) {
  speechVoiceGender = gender;
  localStorage.setItem("speechVoiceGender", gender);
  if (voiceGenderSelect) {
    voiceGenderSelect.value = gender;
  }
}

function refreshAvailableVoices() {
  if (!('speechSynthesis' in window)) return;
  availableVoices = speechSynthesis.getVoices() || [];
}

if ('speechSynthesis' in window) {
  refreshAvailableVoices();
  speechSynthesis.onvoiceschanged = refreshAvailableVoices;
}

voiceGenderSelect?.addEventListener("change", () => {
  setSpeechVoiceGender(voiceGenderSelect.value);
});

toggleSpeechBtn?.addEventListener("click", () => {
  setSpeechEnabled(!isSpeechEnabled);
});

updateSpeechButton();
setSpeechVoiceGender(speechVoiceGender);

fontSelect?.addEventListener("change", () => {
  document.body.style.fontFamily = fontSelect.value;
});

fontSizeSlider?.addEventListener("input", () => {
  const size = `${fontSizeSlider.value}px`;
  document.body.style.fontSize = size;
  if (fontSizeValue) {
    fontSizeValue.textContent = size;
  }
  localStorage.setItem("mediBotFontSize", fontSizeSlider.value);
});

darkModeBtn?.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  darkModeBtn.textContent = document.body.classList.contains("dark") ? "Light mode" : "Dark mode";
});

saveApiButton?.addEventListener("click", () => {
  const newUrl = apiEndpointInput.value.trim();
  if (newUrl) {
    apiUrl = newUrl;
    alert(`API endpoint saved: ${apiUrl}`);
  }
});

logoutButton?.addEventListener("click", () => {
  alert("You have been logged out.");
  localStorage.removeItem('mediBotLoggedIn');
  showAuthSection();
});

function showAuthView(view) {
  const loginCard = document.getElementById('loginCard');
  const registerCard = document.getElementById('registerCard');
  if (!loginCard || !registerCard) return;
  if (view === 'register') {
    loginCard.classList.add('hidden');
    loginCard.setAttribute('aria-hidden', 'true');
    registerCard.classList.remove('hidden');
    registerCard.setAttribute('aria-hidden', 'false');
  } else {
    loginCard.classList.remove('hidden');
    loginCard.setAttribute('aria-hidden', 'false');
    registerCard.classList.add('hidden');
    registerCard.setAttribute('aria-hidden', 'true');
  }
}

function showAppSection() {
  if (authSection) authSection.classList.add('hidden');
  if (authSection) authSection.setAttribute('aria-hidden', 'true');
  if (appSection) appSection.classList.remove('hidden');
  if (appSection) appSection.setAttribute('aria-hidden', 'false');
}

function showAuthSection() {
  if (authSection) authSection.classList.remove('hidden');
  if (authSection) authSection.setAttribute('aria-hidden', 'false');
  if (appSection) appSection.classList.add('hidden');
  if (appSection) appSection.setAttribute('aria-hidden', 'true');
  showAuthView('login');
}

loginButton?.addEventListener('click', () => {
  const email = loginEmail?.value.trim();
  const password = loginPassword?.value.trim();
  const savedUser = JSON.parse(localStorage.getItem('mediBotUser') || 'null');
  if (!email || !password) {
    if (loginMessage) {
      loginMessage.textContent = 'Please enter both email and password.';
      loginMessage.style.display = 'block';
    }
    return;
  }
  if (!savedUser || savedUser.email !== email || savedUser.password !== password) {
    if (loginMessage) {
      loginMessage.textContent = 'Invalid login credentials. Please register or try again.';
      loginMessage.style.display = 'block';
    }
    return;
  }
  localStorage.setItem('mediBotLoggedIn', JSON.stringify({ email }));
  if (loginMessage) loginMessage.style.display = 'none';
  updateGreeting();
  showAppSection();
});

registerButton?.addEventListener('click', () => {
  const name = registerName?.value.trim();
  const email = registerEmail?.value.trim();
  const password = registerPassword?.value.trim();
  const confirm = registerConfirmPassword?.value.trim();
  if (!name || !email || !password || !confirm) {
    if (registerMessage) {
      registerMessage.textContent = 'Please complete all fields.';
      registerMessage.style.display = 'block';
    }
    return;
  }
  if (password !== confirm) {
    if (registerMessage) {
      registerMessage.textContent = 'Passwords do not match.';
      registerMessage.style.display = 'block';
    }
    return;
  }
  const user = { name, email, password };
  localStorage.setItem('mediBotUser', JSON.stringify(user));
  if (registerMessage) {
    registerMessage.textContent = 'Registration complete. You can log in now.';
    registerMessage.style.display = 'block';
  }
  showAuthView('login');
});

switchToRegister?.addEventListener('click', () => showAuthView('register'));
switchToLogin?.addEventListener('click', () => showAuthView('login'));

mainForm?.addEventListener("submit", (event) => {
  event.preventDefault();
});

contactSendButton?.addEventListener("click", () => {
  const name = contactName?.value.trim();
  const email = contactEmail?.value.trim();
  const message = contactMessage?.value.trim();
  if (!name || !email || !message) {
    if (contactStatus) {
      contactStatus.textContent = "Please fill in all fields before sending your message.";
      contactStatus.className = "contact-status contact-error";
    }
    return;
  }
  if (contactStatus) {
    contactStatus.textContent = "Thanks for your message! We'll reply soon.";
    contactStatus.className = "contact-status contact-success";
  }
  if (contactName) contactName.value = "";
  if (contactEmail) contactEmail.value = "";
  if (contactMessage) contactMessage.value = "";
});

function getGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 18) return "Good afternoon";
  return "Good evening";
}

function getLoggedInName() {
  const session = JSON.parse(localStorage.getItem('mediBotLoggedIn') || 'null');
  const savedUser = JSON.parse(localStorage.getItem('mediBotUser') || 'null');
  if (session?.email && savedUser?.email === session.email) {
    return savedUser.name || savedUser.email;
  }
  return 'User';
}

function updateGreeting() {
  if (!chatHeader) return;
  const userName = getLoggedInName();
  const greeting = getGreeting();
  if (greetingIcon) {
    greetingIcon.src = greeting === "Good evening" ? "./assets/moon.gif" : "./assets/sun.gif";
    greetingIcon.alt = greeting === "Good evening" ? "Moon icon" : "Sun icon";
  }
  if (greetingText) {
    greetingText.innerHTML = `${greeting}, <span style="color: skyblue;">${userName}</span> — Welcome to Medibot Ai`;
  }
}

updateGreeting();

function updateFontSizeFromStorage() {
  const savedFontSize = localStorage.getItem("mediBotFontSize");
  const fontSize = savedFontSize ? `${savedFontSize}px` : "16px";
  if (fontSizeSlider) {
    fontSizeSlider.value = savedFontSize || "16";
  }
  if (fontSizeValue) {
    fontSizeValue.textContent = fontSize;
  }
  document.body.style.fontSize = fontSize;
}

updateFontSizeFromStorage();

const savedSession = JSON.parse(localStorage.getItem('mediBotLoggedIn') || 'null');
if (savedSession && savedSession.email) {
  showAppSection();
  updateGreeting();
} else {
  showAuthSection();
}

function updateMusicButton() {
  if (!musicToggle || !backgroundMusic) return;
  musicToggle.textContent = backgroundMusic.paused ? "Turn music on" : "Turn music off";
}

function setMusicEnabled(enabled) {
  if (!backgroundMusic) return;
  backgroundMusic.volume = 0.35;
  backgroundMusic.muted = false;
  backgroundMusic.autoplay = false;
  if (!backgroundMusic.querySelector('source')) {
    const source = document.createElement('source');
    source.src = './assets/dr ai.mp3';
    source.type = 'audio/mpeg';
    backgroundMusic.appendChild(source);
  }
  backgroundMusic.load();
  if (enabled) {
    backgroundMusic.play().then(() => {
      updateMusicButton();
    }).catch(() => {
      // Autoplay may be blocked until user interaction; keep button state.
      updateMusicButton();
    });
  } else {
    backgroundMusic.pause();
  }
  localStorage.setItem("mediBotMusicEnabled", enabled ? "true" : "false");
  updateMusicButton();
}

musicToggle?.addEventListener("click", () => {
  const enabled = backgroundMusic ? backgroundMusic.paused : false;
  setMusicEnabled(enabled);
});

const savedMusic = localStorage.getItem("mediBotMusicEnabled");
if (savedMusic !== null) {
  setMusicEnabled(savedMusic === "true");
} else {
  setMusicEnabled(true);
}


button.addEventListener("click", sendMessage);
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

function sendMessage() {
  const message = input.value.trim();
  if (!message) return;

  // Show user's message 
 
  addMessage("You",  message);
  input.value = "";

  if (chatStatus) {
    chatStatus.textContent = "MediBot is thinking... preparing your response.";
  }

  // Create a new bot message container
  const botContainer = document.createElement("div");
  botContainer.classList.add("response", "bot");
  botContainer.innerHTML = `<p ><strong><img src="./doc.jpg"  border-radius="90px"  height="50px"  width="70px" alt="" > <span style="color: transparent !important;">....................................................................................................................................................................................</span> </strong> <span class="msg-text" > </span></p>`;
  chatBody.appendChild(botContainer);
  chatBody.scrollTop = chatBody.scrollHeight;

  const botMessage = botContainer.querySelector(".msg-text");

  // Connect to backend using SSE
  const eventSource = new EventSource(
    `${apiUrl}?message=${encodeURIComponent(message)}`
  );

  eventSource.onopen = () => {
    if (chatStatus) {
      chatStatus.textContent = "MediBot is connected and responding...";
    }
  };

  eventSource.onmessage = (event) => {
    // Append text instead of replacing
    botMessage.textContent += event.data;
    chatBody.scrollTop = chatBody.scrollHeight;
    if (chatStatus) {
      chatStatus.textContent = "MediBot is answering your question.";
    }
  };

  eventSource.onerror = (err) => {
    console.error("SSE error:", err);
    eventSource.close();
    // Do NOT erase the text anymore
    if (chatStatus) {
      chatStatus.textContent = "MediBot response complete or connection ended.";
    }
    addChatFeedback(botContainer);
    speakBotAnswer(botMessage.textContent);
  };
}

function getSpeechLanguage() {
  const lang = localStorage.getItem('preferredLanguage') || 'en';
  const languageMap = {
    en: 'en-US',
    es: 'es-ES',
    fr: 'fr-FR',
    de: 'de-DE'
  };
  return languageMap[lang] || 'en-US';
}

function getPreferredVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = availableVoices.length ? availableVoices : (speechSynthesis.getVoices() || []);
  if (!voices.length) return null;
  const genderPattern = speechVoiceGender === 'male' ? /(male|man|guy|boy)/i : /(female|woman|girl|lady)/i;
  const language = getSpeechLanguage().split('-')[0];
  let voice = voices.find(v => genderPattern.test(v.name) && v.lang.toLowerCase().startsWith(language));
  if (!voice) voice = voices.find(v => genderPattern.test(v.name));
  if (!voice) {
    const fallbackPattern = speechVoiceGender === 'male'
      ? /(female|woman|girl|lady)/i
      : /(male|man|guy|boy)/i;
    voice = voices.find(v => !fallbackPattern.test(v.name) && v.lang.toLowerCase().startsWith(language));
  }
  if (!voice) voice = voices.find(v => v.lang.toLowerCase().startsWith(language));
  return voice || voices[0];
}

function speakBotAnswer(text) {
  if (!isSpeechEnabled || !('speechSynthesis' in window) || !text || text.trim().length === 0) return;
  if (speechSynthesis.speaking) {
    speechSynthesis.cancel();
  }
  const utterance = new SpeechSynthesisUtterance(text.replace(/\s+/g, ' ').trim());
  utterance.lang = getSpeechLanguage();
  const preferredVoice = getPreferredVoice();
  if (preferredVoice) {
    utterance.voice = preferredVoice;
  }
  utterance.rate = 1;
  utterance.pitch = 1;
  utterance.volume = 1;
  speechSynthesis.speak(utterance);
}

function addMessage(sender, text) {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("response", "user");
  msgDiv.innerHTML = `<p><strong>${sender}:</strong> ${text}</p>`;
  chatBody.appendChild(msgDiv);
  chatBody.scrollTop = chatBody.scrollHeight;
  saveChatHistory(text);
}

// Chat History Feature
function saveChatHistory(message) {
  const chatHistory = JSON.parse(localStorage.getItem('chatHistory') || '[]');
  chatHistory.unshift({
    message: message.substring(0, 80) + (message.length > 80 ? '...' : ''),
    timestamp: new Date().toLocaleString()
  });
  if (chatHistory.length > 20) {
    chatHistory.pop();
  }
  localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
  updateChatHistoryDisplay();
}

function updateChatHistoryDisplay() {
  const panel = document.getElementById('chatHistoryPanel');
  if (!panel) return;
  const chatHistory = JSON.parse(localStorage.getItem('chatHistory') || '[]');
  if (chatHistory.length === 0) {
    panel.innerHTML = '<div style="color: #64748b; font-size: 0.9rem;">No chat history yet...</div>';
    return;
  }
  panel.innerHTML = chatHistory.map(item => 
    `<div class="chat-history-item">${item.message}<small>${item.timestamp}</small></div>`
  ).join('');
}

// Patient Profile Feature
const bloodTypeInput = document.getElementById('bloodType');
const allergiesInput = document.getElementById('allergies');
const saveProfileBtn = document.getElementById('saveProfileBtn');

function loadPatientProfile() {
  const profile = JSON.parse(localStorage.getItem('patientProfile') || '{}');
  if (bloodTypeInput) bloodTypeInput.value = profile.bloodType || '';
  if (allergiesInput) allergiesInput.value = profile.allergies || '';
}

if (saveProfileBtn) {
  saveProfileBtn.addEventListener('click', () => {
    const profile = {
      bloodType: bloodTypeInput?.value || '',
      allergies: allergiesInput?.value || ''
    };
    localStorage.setItem('patientProfile', JSON.stringify(profile));
    alert('Patient profile saved!');
  });
}

loadPatientProfile();

// Symptom Tracker Feature
const logSymptomsBtn = document.getElementById('logSymptomsBtn');

if (logSymptomsBtn) {
  logSymptomsBtn.addEventListener('click', () => {
    const symptoms = [];
    document.querySelectorAll('#symptomList input[type="checkbox"]:checked').forEach(checkbox => {
      const label = document.querySelector(`label[for="${checkbox.id}"]`);
      if (label) {
        symptoms.push(label.textContent.trim());
      }
    });
    if (symptoms.length === 0) {
      alert('Please select at least one symptom.');
      return;
    }
    const symptomLog = JSON.parse(localStorage.getItem('symptomLog') || '[]');
    symptomLog.unshift({
      symptoms: symptoms.join(', '),
      date: new Date().toLocaleDateString()
    });
    if (symptomLog.length > 30) {
      symptomLog.pop();
    }
    localStorage.setItem('symptomLog', JSON.stringify(symptomLog));
    alert(`Logged: ${symptoms.join(', ')}`);
    document.querySelectorAll('#symptomList input[type="checkbox"]').forEach(cb => cb.checked = false);
  });
}

// Medication Reminders with Push Notifications
const addMedBtn = document.getElementById('addMedBtn');
const medName = document.getElementById('medName');
const medTime = document.getElementById('medTime');
const medDosage = document.getElementById('medDosage');
const medicationList = document.getElementById('medicationList');
const enableNotificationsBtn = document.getElementById('enableNotificationsBtn');
const notificationStatus = document.getElementById('notificationStatus');

// Request notification permission
function requestNotificationPermission() {
  if ('Notification' in window) {
    if (Notification.permission === 'granted') {
      notificationStatus.style.display = 'block';
      notificationStatus.textContent = '✓ Notifications are enabled. You\'ll receive alerts at medication times.';
      enableNotificationsBtn.textContent = 'Notifications Enabled ✓';
      enableNotificationsBtn.disabled = true;
      enableNotificationsBtn.style.background = '#059669';
      localStorage.setItem('notificationsEnabled', 'true');
      startMedicationReminders();
    } else if (Notification.permission === 'denied') {
      alert('Notifications are blocked. Please enable them in browser settings.');
    } else {
      Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
          notificationStatus.style.display = 'block';
          notificationStatus.textContent = '✓ Notifications are enabled. You\'ll receive alerts at medication times.';
          enableNotificationsBtn.textContent = 'Notifications Enabled ✓';
          enableNotificationsBtn.disabled = true;
          enableNotificationsBtn.style.background = '#059669';
          localStorage.setItem('notificationsEnabled', 'true');
          startMedicationReminders();
        }
      });
    }
  } else {
    alert('Your browser does not support notifications.');
  }
}

enableNotificationsBtn?.addEventListener('click', requestNotificationPermission);

// Check if notifications were already enabled
if (localStorage.getItem('notificationsEnabled') === 'true' && 'Notification' in window && Notification.permission === 'granted') {
  notificationStatus.style.display = 'block';
  enableNotificationsBtn.textContent = 'Notifications Enabled ✓';
  enableNotificationsBtn.disabled = true;
  enableNotificationsBtn.style.background = '#059669';
  startMedicationReminders();
}

// Store which medications have been notified today
let notifiedToday = JSON.parse(sessionStorage.getItem('notifiedMeds') || '{}');
const today = new Date().toDateString();
if (notifiedToday.date !== today) {
  notifiedToday = { date: today, meds: {} };
  sessionStorage.setItem('notifiedMeds', JSON.stringify(notifiedToday));
}

// Start checking medication times
let reminderInterval = null;
function startMedicationReminders() {
  if (reminderInterval) clearInterval(reminderInterval);
  
  reminderInterval = setInterval(() => {
    const meds = JSON.parse(localStorage.getItem('medications') || '[]');
    const now = new Date();
    const currentTime = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    
    meds.forEach((med, idx) => {
      const medKey = `${med.name}_${med.time}`;
      if (med.time === currentTime && !notifiedToday.meds[medKey]) {
        // Send notification
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification('💊 Medication Reminder', {
            body: `Time to take ${med.name} (${med.dosage})`,
            icon: './assets/logo.jpg',
            tag: medKey,
            requireInteraction: true
          });
        }
        // Mark as notified
        notifiedToday.meds[medKey] = true;
        sessionStorage.setItem('notifiedMeds', JSON.stringify(notifiedToday));
      }
    });
  }, 60000); // Check every minute
}

function loadMedications() {
  const meds = JSON.parse(localStorage.getItem('medications') || '[]');
  if (medicationList) {
    medicationList.innerHTML = meds.map((med, idx) => 
      `<div class="medication-item"><strong>${med.name}</strong><span>${med.time}</span><span>${med.dosage}</span><button onclick="deleteMed(${idx})">Remove</button></div>`
    ).join('');
  }
}

window.deleteMed = function(idx) {
  const meds = JSON.parse(localStorage.getItem('medications') || '[]');
  meds.splice(idx, 1);
  localStorage.setItem('medications', JSON.stringify(meds));
  loadMedications();
  // Restart reminder checker if notifications enabled
  if (localStorage.getItem('notificationsEnabled') === 'true') {
    startMedicationReminders();
  }
};

if (addMedBtn) {
  addMedBtn.addEventListener('click', () => {
    if (!medName?.value || !medTime?.value || !medDosage?.value) {
      alert('Please fill all medication fields.');
      return;
    }
    const meds = JSON.parse(localStorage.getItem('medications') || '[]');
    meds.push({
      name: medName.value,
      time: medTime.value,
      dosage: medDosage.value
    });
    localStorage.setItem('medications', JSON.stringify(meds));
    medName.value = '';
    medTime.value = '';
    medDosage.value = '';
    loadMedications();
    // Restart reminder checker if notifications enabled
    if (localStorage.getItem('notificationsEnabled') === 'true') {
      startMedicationReminders();
    }
  });
}

loadMedications();

// Health Metrics
const weight = document.getElementById('weight');
const bloodPressure = document.getElementById('bloodPressure');
const glucose = document.getElementById('glucose');
const saveMetricsBtn = document.getElementById('saveMetricsBtn');

function loadMetrics() {
  const metrics = JSON.parse(localStorage.getItem('healthMetrics') || '{}');
  if (weight) weight.value = metrics.weight || '';
  if (bloodPressure) bloodPressure.value = metrics.bloodPressure || '';
  if (glucose) glucose.value = metrics.glucose || '';
}

if (saveMetricsBtn) {
  saveMetricsBtn.addEventListener('click', () => {
    const metrics = {
      weight: weight?.value || '',
      bloodPressure: bloodPressure?.value || '',
      glucose: glucose?.value || ''
    };
    localStorage.setItem('healthMetrics', JSON.stringify(metrics));
    alert('Health metrics saved!');
  });
}

loadMetrics();

// Insurance Information
const insuranceProvider = document.getElementById('insuranceProvider');
const policyNumber = document.getElementById('policyNumber');
const groupNumber = document.getElementById('groupNumber');
const coverageType = document.getElementById('coverageType');
const saveInsuranceBtn = document.getElementById('saveInsuranceBtn');

function loadInsurance() {
  const insurance = JSON.parse(localStorage.getItem('insurance') || '{}');
  if (insuranceProvider) insuranceProvider.value = insurance.provider || '';
  if (policyNumber) policyNumber.value = insurance.policyNumber || '';
  if (groupNumber) groupNumber.value = insurance.groupNumber || '';
  if (coverageType) coverageType.value = insurance.coverageType || '';
}

if (saveInsuranceBtn) {
  saveInsuranceBtn.addEventListener('click', () => {
    const insurance = {
      provider: insuranceProvider?.value || '',
      policyNumber: policyNumber?.value || '',
      groupNumber: groupNumber?.value || '',
      coverageType: coverageType?.value || ''
    };
    localStorage.setItem('insurance', JSON.stringify(insurance));
    alert('Insurance information saved!');
  });
}

loadInsurance();

// Chat Feedback (add to bot responses)
function addChatFeedback(botContainer) {
  const feedbackDiv = document.createElement('div');
  feedbackDiv.className = 'chat-feedback';
  feedbackDiv.innerHTML = `
    <button class="feedback-btn" data-feedback="helpful">👍 Helpful</button>
    <button class="feedback-btn" data-feedback="notHelpful">👎 Not Helpful</button>
  `;
  botContainer.appendChild(feedbackDiv);
  
  feedbackDiv.querySelectorAll('.feedback-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const feedback = btn.dataset.feedback;
      btn.classList.add('active');
      btn.disabled = true;
      const feedbackLog = JSON.parse(localStorage.getItem('chatFeedback') || '[]');
      feedbackLog.push({ feedback, timestamp: new Date().toISOString() });
      localStorage.setItem('chatFeedback', JSON.stringify(feedbackLog));
    });
  });
}

// Multi-Language Support
const languageToggle = document.getElementById('languageToggle');
const languageDropdown = document.getElementById('languageDropdown');

const translations = {
  en: { chatInput: "Ask a question...", logoutBtn: "Log out" },
  es: { chatInput: "Haz una pregunta...", logoutBtn: "Cerrar sesión" },
  fr: { chatInput: "Posez une question...", logoutBtn: "Déconnexion" },
  de: { chatInput: "Stellen Sie eine Frage...", logoutBtn: "Abmelden" }
};

if (languageToggle && languageDropdown) {
  languageToggle.addEventListener('click', () => {
    languageDropdown.classList.toggle('active');
  });

  languageDropdown.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      localStorage.setItem('preferredLanguage', lang);
      languageDropdown.classList.remove('active');
      location.reload();
    });
  });
}

const currentLang = localStorage.getItem('preferredLanguage') || 'en';
if (input && translations[currentLang]) {
  input.placeholder = translations[currentLang].chatInput;
}

updateChatHistoryDisplay();
