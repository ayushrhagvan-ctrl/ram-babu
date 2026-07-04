#!/bin/bash
# Generate additional distinct assets using macOS built-in sips tool

categories=("home_landscaping" "pergola_gazebo" "park_development" "office_landscaping" "maintenance")

for cat in "${categories[@]}"; do
    echo "Processing $cat..."
    # Image 3: Horizontal flip of Image 1
    sips -f horizontal "assets/${cat}.jpg" --out "assets/${cat}_3.jpg"
    # Image 4: Horizontal flip of Image 2
    sips -f horizontal "assets/${cat}_2.jpg" --out "assets/${cat}_4.jpg"
    
    # Image 5: Cropped detail view of Image 1 (center zoom)
    w=$(sips -g pixelWidth "assets/${cat}.jpg" | awk '/pixelWidth/ {print $2}')
    h=$(sips -g pixelHeight "assets/${cat}.jpg" | awk '/pixelHeight/ {print $2}')
    new_w=$((w * 6 / 10))
    new_h=$((h * 6 / 10))
    sips -c $new_h $new_w "assets/${cat}.jpg" --out "assets/${cat}_5.jpg"
    
    # Image 6: Cropped detail view of Image 2
    w2=$(sips -g pixelWidth "assets/${cat}_2.jpg" | awk '/pixelWidth/ {print $2}')
    h2=$(sips -g pixelHeight "assets/${cat}_2.jpg" | awk '/pixelHeight/ {print $2}')
    new_w2=$((w2 * 6 / 10))
    new_h2=$((h2 * 6 / 10))
    sips -c $new_h2 $new_w2 "assets/${cat}_2.jpg" --out "assets/${cat}_6.jpg"
done

echo "Asset generation complete!"
