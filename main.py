import cv2
import os
import sys

# Import the AI generator we built earlier
from scripts.generate_code import generate_react_code

def extract_layout_dsl(image_path):
    print(f"[1/3] Analyzing image structure: {image_path}...")
    img = cv2.imread(image_path)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    
    # Preprocessing
    blurred = cv2.GaussianBlur(gray, (5, 5), 0)
    thresh = cv2.adaptiveThreshold(blurred, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, 
                                   cv2.THRESH_BINARY_INV, 11, 2)

    # Find shapes and hierarchy
    contours, hierarchy = cv2.findContours(thresh, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)
    
    if hierarchy is None: 
        return ""
    hierarchy = hierarchy[0]

    # 1. Filter contours and build a mapping
    valid_contours = {}
    for i, cnt in enumerate(contours):
        x, y, w, h = cv2.boundingRect(cnt)
        if cv2.contourArea(cnt) > 800 and w > 40 and h > 30:
            valid_contours[i] = {'x': x, 'y': y, 'w': w, 'h': h, 'parent': hierarchy[i][3]}

    # 2. Build the Family Tree (Parent -> Children mapping)
    children_map = {i: [] for i in valid_contours}
    roots = []
    
    for i, data in valid_contours.items():
        parent = data['parent']
        # If parent exists in our valid list, add it as a child. Otherwise, it's a root.
        if parent in valid_contours:
            children_map[parent].append(i)
        else:
            roots.append(i)

    # 3. Sort children Top-to-Bottom, Left-to-Right
    for parent_id in children_map:
        children_map[parent_id].sort(key=lambda idx: (valid_contours[idx]['y'], valid_contours[idx]['x']))
    roots.sort(key=lambda idx: (valid_contours[idx]['y'], valid_contours[idx]['x']))

    # 4. THE RECURSIVE FUNCTION
    def build_dsl_recursive(node_id):
        children = children_map[node_id]
        # If it has children, it's a container. If not, it's an element.
        tag = "container" if len(children) > 0 else "element"
        
        dsl_string = f"<{tag}> "
        
        # Recursively process all items inside this box
        for child_id in children:
            dsl_string += build_dsl_recursive(child_id)
            
        # Close the container once all children are processed!
        if tag == "container":
            dsl_string += f"</{tag}> "
            
        return dsl_string

    # 5. Kick off the recursion starting from the root elements
    final_dsl = ""
    for root_id in roots:
        final_dsl += build_dsl_recursive(root_id)

    cleaned_dsl = final_dsl.strip()
    print(f"[2/3] RECURSIVE DSL Generated: {cleaned_dsl}")
    return cleaned_dsl

if __name__ == "__main__":
    image_file = os.path.join("data", "sketch.png")
    
    if not os.path.exists(image_file):
        print(f"Error: Could not find {image_file}")
        sys.exit()

    # Step 1: Vision -> DSL
    layout_dsl = extract_layout_dsl(image_file)
    
    if not layout_dsl:
        print("Could not find any clear shapes in the image.")
        sys.exit()

    # Step 2: DSL -> T5 AI -> React Code
    print("[3/3] Passing to T5 Model for Translation...")
    final_react_code = generate_react_code(layout_dsl)
    
    if final_react_code:
        # Step 3: Save to a real file!
        output_file = "App.jsx"
        with open(output_file, "w", encoding="utf-8") as f:
            f.write(final_react_code)
            
        print(f"\nSUCCESS! Your code has been saved to {output_file}")
    else:
        print("\nFailed to generate code. Check your model paths.")