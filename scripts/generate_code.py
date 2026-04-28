import torch
import os
from transformers import T5Tokenizer, T5ForConditionalGeneration

def generate_react_code(dsl_string, model_path="./my_sketch2code_model"):
    if not os.path.exists(model_path):
        print(f"Error: Model not found at {model_path}. Did you run the trainer?")
        return None

    print("Loading fine-tuned Sketch2Code model...")
    
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    print(f"Using compute device: {device}")

    tokenizer = T5Tokenizer.from_pretrained(model_path)
    model = T5ForConditionalGeneration.from_pretrained(model_path).to(device)
    
    input_text = f"translate DSL to Code: {dsl_string}"
    input_ids = tokenizer(input_text, return_tensors="pt").input_ids.to(device)
    
    print(f"\n[AI Input]: {input_text}")
    print("Thinking...\n")
    
    # Clean, strict generation parameters for code
    outputs = model.generate(
        input_ids, 
        max_length=512,             
        num_beams=3,                
        early_stopping=True
    )
    
    # Decode the output
    generated_code = tokenizer.decode(outputs[0], skip_special_tokens=True)
    
    # THE NLP HACK: Swap the brackets back to valid HTML/React!
    generated_code = generated_code.replace("[", "<").replace("]", ">")
    
    print("=== GENERATED REACT CODE ===")
    print(generated_code)
    print("============================")

    return generated_code

if __name__ == "__main__":
    # Test it with the exact string from our flowchart
    test_dsl = "<element> <element> <container> <element> </container>"
    final_code = generate_react_code(test_dsl)