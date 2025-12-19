// API Manager for Google Gemini
var API = {
    apiKey: null,
    
    init: function() {
        API.apiKey = Storage.get('gemini_api_key');
        
        var notice = document.getElementById('api-key-notice');
        var saveBtn = document.getElementById('save-api-key');
        var closeBtn = document.getElementById('close-api-notice');
        var input = document.getElementById('api-key-input');
        
        if (API.apiKey) {
            notice.style.display = 'none';
        }
        
        saveBtn.addEventListener('click', function() {
            var key = input.value.trim();
            if (key) {
                Storage.set('gemini_api_key', key);
                API.apiKey = key;
                notice.style.display = 'none';
                alert('API Key saved successfully!');
            } else {
                alert('Please enter a valid API key');
            }
        });
        
        closeBtn.addEventListener('click', function() {
            notice.style.display = 'none';
        });
        
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                saveBtn.click();
            }
        });
    },
    
    callGemini: function(prompt) {
        if (!API.apiKey) {
            alert('Please set your Google Gemini API key first');
            return Promise.resolve(null);
        }
        
        return fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=' + API.apiKey, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }]
            })
        })
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            if (data.error) {
                console.error('Gemini API Error:', data.error);
                alert('API Error: ' + data.error.message);
                return null;
            }
            
            return data.candidates[0].content.parts[0].text;
        })
        .catch(function(error) {
            console.error('API Call Error:', error);
            alert('Failed to call Gemini API: ' + error.message);
            return null;
        });
    }
};
