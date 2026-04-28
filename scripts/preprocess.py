import cv2
import os

def preprocess_image(image_path):
    # 1. Load the image
    img = cv2.imread(image_path)
    
    if img is None:
        print(f"Error: Could not find image at {image_path}")
        return

    # 2. Convert to Grayscale (removes color noise)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    # 3. Apply Gaussian Blur (smooths out paper texture)
    blurred = cv2.GaussianBlur(gray, (5, 5), 0)

    # 4. Adaptive Thresholding (makes it high contrast black & white)
    # This helps separate the pen strokes from the paper background
    thresh = cv2.adaptiveThreshold(blurred, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, 
                                   cv2.THRESH_BINARY_INV, 11, 2)

    # 5. Canny Edge Detection (finds the outlines)
    edges = cv2.Canny(blurred, 50, 150)

    # Show the results (for debugging)
    cv2.imshow("Original", img)
    cv2.imshow("Threshold", thresh)
    cv2.imshow("Edges", edges)

    print("Preprocessing complete. Press any key on the image window to close.")
    cv2.waitKey(0)
    cv2.destroyAllWindows()

if __name__ == "__main__":
    # Ensure the path points to your actual image in the data folder
    sample_image = os.path.join("data", "sketch.png") 
    preprocess_image(sample_image)