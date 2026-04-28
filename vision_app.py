import os
import time
from PIL import Image
from google import genai

# Automatically grabs your API key from the terminal environment
client = genai.Client()

def flowchart_to_react(image_path, output_path="App.jsx"):
    print(f"👀 Analyzing flowchart: {image_path}...")
    
    try:
        image = Image.open(image_path)
    except FileNotFoundError:
        print(f"❌ Error: Could not find image at {image_path}. Check your path!")
        return

    print("🧠 Generating elite, sandbox-ready UI architecture...")
    
    max_retries = 3
    base_delay = 5 

    # The upgraded, highly-engineered prompt payload
    # The ultimate "Enterprise-Grade" prompt payload
    # The ultimate "Interactive-Grade" prompt payload
    mega_prompt = """
    You are an Awwwards-winning Principal Frontend Architect. Your task is to translate the provided sketch/wireframe into a breathtaking, production-ready React Single Page Application (.jsx).

CRITICAL ARCHITECTURE RULES (DO NOT FAIL THESE):
1. NO SPLASH SCREENS: The application MUST render the full, beautiful, complex UI immediately on load. Do NOT hide the interface behind a "Start", "Enter", or "Loading" button. 
2. RAW CODE ONLY: Output ONLY valid, raw JSX code. The very first line must be `import` and the last line must be `export default App;`. 
3. NO MARKDOWN: Do NOT wrap the code in ```jsx or ``` blocks. 
4. NO PLACEHOLDERS: Generate a massive, exhaustive file. Use rich, detailed dummy data arrays to fully populate every section (e.g., charts, activity feeds, product grids).

ELITE UI/UX DESIGN CONSTRAINTS (Tailwind CSS):
1. Immediate Visual Impact: Use modern web design trends like Bento Grids, floating glassmorphism sidebars, or highly structured dashboard layouts. 
2. Premium Depth: Utilize deep, layered drop shadows (`shadow-2xl`, `shadow-black/5`), subtle background gradients (`bg-gradient-to-br from-slate-50 to-slate-100`), and ultra-thin borders (`border border-white/20`) to separate components.
3. Fluid, Constant Interactivity: Inject life into every element. Liberally use Tailwind's transition utilities (`transition-all duration-500 ease-out`). Use `group` and `peer` classes for complex hover effects. Cards should lift (`hover:-translate-y-2`), buttons should scale (`active:scale-95`), and inactive elements should dim slightly to maintain focus.
4. Rich State Management: Use `useState` to make tabs, dropdowns, and navigation functional. Clicking a sidebar item or a tab MUST instantly swap the main content area using conditional rendering.
5. Zero External Assets: You are strictly forbidden from using `<img>` tags or external image URLs. You MUST use inline raw SVG paths (e.g., Lucide/Heroicons) for every single icon, avatar, or visual flourish.

Analyze the sketch. Skip all pleasantries. Generate the ultimate React application now."""
    for attempt in range(max_retries):
        try:
            # Using the Lite model to bypass server traffic
            response = client.models.generate_content(
                model="gemini-2.5-flash-lite", 
                contents=[mega_prompt, image]
            )
            
            clean_code = response.text.strip()
            # Failsafe cleanup just in case it still adds markdown
            if clean_code.startswith("```"):
                clean_code = clean_code.split("\n", 1)[-1] 
            if clean_code.endswith("```"):
                clean_code = clean_code.rsplit("\n", 1)[0] 

            with open(output_path, "w", encoding="utf-8") as f:
                f.write(clean_code.strip())
            
            print(f"✅ Massive Victory! Elite UI saved to {output_path}")
            return 

        except Exception as e:
            error_msg = str(e).lower()
            if "503" in error_msg or "unavailable" in error_msg or "429" in error_msg:
                if attempt < max_retries - 1:
                    wait_time = base_delay * (2 ** attempt)
                    print(f"⚠️ Server busy. Retrying in {wait_time} seconds... (Attempt {attempt + 1}/{max_retries})")
                    time.sleep(wait_time)
                else:
                    print("❌ Google's servers are too busy right now. Try again later.")
                    raise e 
            else:
                raise e

if __name__ == "__main__":
    flowchart_to_react("data/image.png")