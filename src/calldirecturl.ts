import * as dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();
// Set up the API endpoint and headers
const url = `${process.env.PERPLEXITY_BASE_URL}/chat/completions`;
const headers = {
    'Authorization': `Bearer ${process.env.PERPLEXITY_API_KEY}`, // Replace with your actual API key
    'Content-Type': 'application/json'
};



// Define the request payload
const payload = {
    model: 'sonar',
    messages: [
        { role: 'user', content: 'Give results about IPL 2025. who won the trophy?' }
    ]
};

async function main() {
    try {
        // Make the API call
        const response = await fetch(url, {
            method: 'POST',
            headers,
            body: JSON.stringify(payload)
        });
        const data = await response.json();

        // Print the AI's response
        // console.log(data); 
         console.log(data.choices[0].message.content);
    } catch (err) {
        console.error('Error:', err);
    }
}

main();
