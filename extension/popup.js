document.addEventListener('DOMContentLoaded', () => {
    const upiInput = document.getElementById('upiCode');
    const saveBtn = document.getElementById('saveBtn');
    const fillBtn = document.getElementById('fillBtn');
    const statusDiv = document.getElementById('status');
  
    // Load saved UPI code
    chrome.storage.sync.get(['upiCode'], (result) => {
      if (result.upiCode) {
        upiInput.value = result.upiCode;
      }
    });
  
    // Save UPI code
    saveBtn.addEventListener('click', () => {
      const code = upiInput.value.trim();
      if (code) {
        chrome.storage.sync.set({ upiCode: code }, () => {
          statusDiv.textContent = 'Saved successfully!';
          setTimeout(() => { statusDiv.textContent = ''; }, 2000);
        });
      }
    });
  
    // Trigger Auto-Fill
    fillBtn.addEventListener('click', async () => {
      const code = upiInput.value.trim();
      if (!code) {
        statusDiv.textContent = 'Please enter a UPI Code first!';
        statusDiv.style.color = 'red';
        return;
      }
      
      statusDiv.textContent = 'Checking Vault API...';
      statusDiv.style.color = '#007bff';
      
      // Get current active tab
      let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      // Send message to background script to perform API call
      chrome.runtime.sendMessage({ action: "fetchVaultData", upi: code, url: tab.url }, (response) => {
          if (response && response.status === "success") {
              statusDiv.textContent = 'Data received! Auto-filling...';
              statusDiv.style.color = 'green';
              
              // Tell content script to fill the form
              chrome.tabs.sendMessage(tab.id, { action: "fillForm", data: response.data });
          } else {
              statusDiv.textContent = 'Failed to fetch data. Invalid UPI?';
              statusDiv.style.color = 'red';
          }
      });
    });
  });
