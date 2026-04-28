from google import genai

client = genai.Client()

print("🔍 Fetching available models...\n")

# Just print the raw name, no filtering!
for model in client.models.list():
    print(f"✅ {model.name}")