import cv2
import os

def detect_components(image_path):
    img = cv2.imread(image_path)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    blurred = cv2.GaussianBlur(gray, (5, 5), 0)
    thresh = cv2.adaptiveThreshold(blurred, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, 
                                   cv2.THRESH_BINARY_INV, 11, 2)

    # Find contours with HIERARCHY information
    # RETR_TREE retrieves all contours and creates a full family tree
    contours, hierarchy = cv2.findContours(thresh, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)

    if hierarchy is None:
        print("No structures detected.")
        return

    hierarchy = hierarchy[0] # Simplify the array

    for i, cnt in enumerate(contours):
        # Filter out tiny specks (area < 100 pixels)
        if cv2.contourArea(cnt) < 100:
            continue

        # Get bounding box coordinates
        x, y, w, h = cv2.boundingRect(cnt)
        
        # Check if this contour has a parent (Recursive detection)
        parent_idx = hierarchy[i][3]
        
        color = (0, 255, 0) # Green for outer components
        label = "Component"

        if parent_idx != -1:
            color = (255, 0, 0) # Blue for nested/child components
            label = "Child"

        cv2.rectangle(img, (x, y), (x + w, y + h), color, 2)
        cv2.putText(img, label, (x, y - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.5, color, 1)

    cv2.imshow("Detection & Hierarchy", img)
    cv2.waitKey(0)
    cv2.destroyAllWindows()

if __name__ == "__main__":
    sample_image = os.path.join("data", "sketch.png")
    detect_components(sample_image)