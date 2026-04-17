chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "fetchVaultData") {
        const upi = request.upi;
        
        // Extract domain name from the URL
        let domain = "";
        try {
            const urlObj = new URL(request.url);
            domain = urlObj.hostname;
        } catch(e) {
            domain = request.url;
        }

        // Construct API URL
        const apiUrl = `http://localhost:5000/api/extension_verify?upi=${encodeURIComponent(upi)}&wu=${encodeURIComponent(domain)}`;
        
        console.log("Fetching from Vault API: ", apiUrl);

        fetch(apiUrl)
            .then(response => response.json())
            .then(data => {
                console.log("Vault API Response: ", data);
                sendResponse(data);
            })
            .catch(error => {
                console.error("Vault API Error: ", error);
                sendResponse({ status: "error", message: error.toString() });
            });
            
        // Return true to indicate we will send a response asynchronously
        return true; 
    }
});
