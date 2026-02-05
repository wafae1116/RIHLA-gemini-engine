const API_KEY = process.env.GEMINI_API_KEY;

export async function generateGuide(destination) {
    const res = await fetch(
        "https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=" + API_KEY,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                contents: [
                    {
                        role: "user",
                        parts: [
                            {
                                text: `Create a hiking guide for ${destination} in Morocco.
Include:
- Best season
- Difficulty
- Safety tips
- Cultural notes`
                            }
                        ]
                    }
                ]
            })
        }
    );

    const data = await res.json();

    if (!res.ok) {
        console.error(data);
        throw new Error("Gemini API request failed");
    }

    return data.candidates[0].content.parts[0].text;
}
