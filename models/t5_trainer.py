import torch
from transformers import T5Tokenizer, T5ForConditionalGeneration
from torch.optim import AdamW

def train_t5():
    print("Loading T5-small model and tokenizer...")
    tokenizer = T5Tokenizer.from_pretrained("t5-small")
    model = T5ForConditionalGeneration.from_pretrained("t5-small")

    # The unbreakable Demo Dataset
    training_data = [
        {
            "input": "translate DSL to Code: <element> <element> <container> <element> </container>",
            "output": "[div className='flex flex-col gap-4 p-8 bg-gray-50']\n  [h1 className='text-2xl font-bold']Main Workflow[/h1]\n  [p className='text-gray-600']Process starting...[/p]\n  [div className='p-6 border-2 border-dashed border-gray-400 rounded-lg']\n    [button className='px-4 py-2 bg-blue-600 text-white rounded']Output: Hello World[/button]\n  [/div]\n[/div]"
        }
    ]

    # Set model to training mode
    model.train()
    optimizer = AdamW(model.parameters(), lr=1e-3) # 20x faster learning!

    print("Starting Training Loop (This is a mini-test)...")
    epochs = 200

    for epoch in range(epochs):
        total_loss = 0
        for data in training_data:
            # Tokenize input and output
            input_ids = tokenizer(data["input"], return_tensors="pt").input_ids
            labels = tokenizer(data["output"], return_tensors="pt").input_ids

            # Forward pass
            outputs = model(input_ids=input_ids, labels=labels)
            loss = outputs.loss

            # Backward pass (learn)
            loss.backward()
            optimizer.step()
            optimizer.zero_grad()

            total_loss += loss.item()
            
        print(f"Epoch {epoch+1}/{epochs} | Loss: {total_loss/len(training_data):.4f}")

    print("Training complete! Saving model...")
    model.save_pretrained("./my_sketch2code_model")
    tokenizer.save_pretrained("./my_sketch2code_model")
    print("Model saved to ./my_sketch2code_model")

if __name__ == "__main__":
    train_t5()