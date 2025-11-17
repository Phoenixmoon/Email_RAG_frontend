// src/api.js
export async function sendDataToBackend(data, idToken) {
  const response = await fetch("https://hy7r737ng8.execute-api.us-east-1.amazonaws.com/dev", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify(data),
  });
  return await response.json();
}

// temp
export async function tempdownloadEmails(data) {
    const response = await fetch("https://42ilzhzvi3.execute-api.us-east-1.amazonaws.com/dev/download-email-oauth", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Authorization: `Bearer ${idToken}`,
      },
      body: JSON.stringify(data),
    });
    return await response.json();
  }
