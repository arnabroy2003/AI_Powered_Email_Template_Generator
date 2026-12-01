# AI-Powered Email Template Generator

A simple REST API that generates email drafts using AI. The user provides the purpose of the email, the recipient's name, and the preferred tone. The API then generates a short email based on the given details.

I built this project as part of a technical assignment to explore AI integration with a Node.js backend.

## Features

- Generate email drafts using AI
- Customize the email based on its purpose
- Support different writing tones
- Accept recipient name as input
- Measure and log AI response time
- Handle API errors and invalid requests
- Keep the code separated into routes, controllers, and services

## Tech Stack

- Node.js
- Express.js
- Groq API
- JavaScript

## How It Works

The client sends a POST request with the required email details.

The backend validates the request and passes the information to the email generation service. The service sends a prompt to the Groq API, receives the generated email, and returns the result along with the response time.

## API Endpoint

**POST** `/api/email/generate`

### Request Body

```json
{
  "purpose": "Request a project status update",
  "recipient_name": "Rahul",
  "tone": "Professional"
}
```

### Example Response

```json
{
  "success": true,
  "email": "Dear Rahul,\n\nCould you please provide a brief update on the current status of the project?\n\nBest regards,",
  "response_time_ms": 868
}
```

The response time may vary depending on the API response.

## Getting Started

### 1. Clone the repository

```bash
git https://github.com/arnabroy2003/AI_Powered_Email_Template_Generator
cd AI_Powered_Email_Template_Generator
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```env
PORT=3000
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-20b
```

Replace `your_groq_api_key` with your own Groq API key.

### 4. Start the server

```bash
npm run dev
```

The server will start on the configured port.

## Testing

The API can be tested using Postman, Thunder Client, or a REST client.

Make a POST request to:

```text
http://localhost:3000/api/email/generate
```

Add the following header:

```text
Content-Type: application/json
```

Then provide the request body shown above.

## Prompt Approach

The prompt includes the recipient's name, purpose of the email, and requested tone.

I instructed the model to keep the email concise, use a suitable greeting and closing, and return only the email body without additional explanations or Markdown formatting.

## Notes

- A valid Groq API key is required.
- Keep API credentials in the `.env` file.
- Do not commit the `.env` file to the repository.
- AI-generated email content may vary between requests.

## Author

Arnab Roy