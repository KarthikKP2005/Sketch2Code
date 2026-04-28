import cv2
import os
import pytesseract
import re

pytesseract.pytesseract.tesseract_cmd = r'C:\Program Files\Tesseract-OCR\tesseract.exe'

def generate_hybrid_dsl(image_path):
    print(f"Analyzing {image_path} with Pro-Level OCR isolation...")
    img = cv2.imread(image_path)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    
    # NEW TRICK 1: OCR-Specific Thresholding
    # This turns light gray watermarks white (erasing them) 
    # and turns the green/purple boxes pure white, leaving only stark black text.
    _, ocr_thresh = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
    
    # Standard OpenCV Preprocessing for finding shapes
    blurred = cv2.GaussianBlur(gray, (5, 5), 0)
    thresh = cv2.adaptiveThreshold(blurred, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, 
                                   cv2.THRESH_BINARY_INV, 11, 2)

    contours, hierarchy = cv2.findContours(thresh, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)
    if hierarchy is None: return
    hierarchy = hierarchy[0]
    
    dsl_tokens = []

    for i, cnt in enumerate(contours):
        x, y, w, h = cv2.boundingRect(cnt)
        
        # Stricter area filtering
        if cv2.contourArea(cnt) < 800 or w < 40 or h < 30: 
            continue
        
        parent = hierarchy[i][3]
        tag = "container" if parent == -1 else "element"
        
        # NEW TRICK 2: The "Inner Crop"
        # We shave 5 pixels off the edges so Tesseract doesn't read the box borders!
        # ... [Previous code stays the same] ...
        
        margin = 5
        if w > margin*2 and h > margin*2:
            # 1. Crop from the original GRAYSCALE image (not the broken threshold one)
            cropped_roi = gray[y+margin:y+h-margin, x+margin:x+w-margin]
            
            # 2. THE HACK: Blow the image up by 300% so Tesseract can actually see the letters
            enlarged = cv2.resize(cropped_roi, None, fx=3, fy=3, interpolation=cv2.INTER_CUBIC)
            
            # 3. Apply a very simple threshold to the giant image
            _, final_roi = cv2.threshold(enlarged, 150, 255, cv2.THRESH_BINARY)
            
            # 4. Read the giant, high-contrast text
            extracted_text = pytesseract.image_to_string(final_roi, config='--psm 6').strip()
            
            clean_text = re.sub(r'[^a-zA-Z0-9\s.,?!]', '', extracted_text)
            clean_text = " ".join(clean_text.split())
            
            if len(clean_text) > 3:
                dsl_tokens.append({'y': y, 'x': x, 'tag': tag, 'text': clean_text})
            else:
                dsl_tokens.append({'y': y, 'x': x, 'tag': tag, 'text': None})
                
    dsl_tokens.sort(key=lambda k: (k['y'], k['x']))

    final_string = ""
    for t in dsl_tokens:
        if t['text']:
            final_string += f"<{t['tag']} text='{t['text']}'> "
        else:
            final_string += f"<{t['tag']}> "
            
    print("\n=== HYBRID DSL GENERATED ===")
    print(final_string)
    print("============================\n")
    return final_string

if __name__ == "__main__":
    sample_image = os.path.join("data", "sketch.png")
    try:
        generate_hybrid_dsl(sample_image)
    except FileNotFoundError:
        print("Tesseract error.")