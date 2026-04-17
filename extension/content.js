chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "fillForm") {
        console.log("Self-Sovereign Vault: Filling form with data", request.data);
        
        const data = request.data;
        if (!data) return;

        // Helper function to find input fields and set their values
        function fillField(keywords, value) {
            if (!value) return;
            
            // Convert keywords to lowercase for case-insensitive matching
            const lowerKeywords = keywords.map(k => k.toLowerCase());
            
            const inputs = document.querySelectorAll('input:not([type="hidden"]):not([type="submit"]):not([type="button"])');
            for (let input of inputs) {
                const name = (input.name || "").toLowerCase();
                const id = (input.id || "").toLowerCase();
                const placeholder = (input.placeholder || "").toLowerCase();
                const type = (input.type || "").toLowerCase();
                const ariaLabel = (input.getAttribute('aria-label') || "").toLowerCase();
                
                // If any keyword matches the name, id, placeholder, type, or aria-label
                if (lowerKeywords.some(kw => name.includes(kw) || id.includes(kw) || placeholder.includes(kw) || type.includes(kw) || ariaLabel.includes(kw))) {
                    
                    // Native setter hack to bypass React/Vue value overriding
                    const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
                    if (nativeInputValueSetter) {
                        nativeInputValueSetter.call(input, value);
                    } else {
                        input.value = value;
                    }
                    
                    // Dispatch events so React/Vue/Angular notice the change
                    input.dispatchEvent(new Event('input', { bubbles: true }));
                    input.dispatchEvent(new Event('change', { bubbles: true }));
                    input.style.backgroundColor = "#e8f0fe"; // Highlight slightly to show it was auto-filled
                    break;
                }
            }
        }

        // Map Vault data keys to common HTML input names
        // Note: For login pages, "username" usually expects an email address
        fillField(["name", "first", "full"], data.name);
        fillField(["email", "mail", "login", "user"], data.email);
        fillField(["phone", "mobile", "tel", "cell"], data.mobile);
        fillField(["address", "street"], data.address);
        fillField(["city", "district"], data.district);
        fillField(["zip", "pin", "postal"], data.pincode);
        
        // Show a little notification on the page
        const notification = document.createElement("div");
        notification.textContent = "🛡️ Form auto-filled by Self-Sovereign Vault!";
        notification.style.cssText = "position:fixed; top:20px; right:20px; background:#28a745; color:white; padding:15px; border-radius:5px; z-index:999999; font-family:sans-serif; box-shadow:0 4px 6px rgba(0,0,0,0.1);";
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 4000);
    }
});
