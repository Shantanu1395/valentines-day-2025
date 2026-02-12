#!/bin/bash
# ============================================
# PHOTO CONVERTER FOR VALENTINES WEBSITE
# ============================================
# Run this script after adding new photos or videos:
#   ./convert-photos.sh
#
# It converts all photos to web-compatible JPEGs
# and creates video thumbnails automatically.
# Originals are backed up in photos/originals/

PHOTOS_DIR="$(dirname "$0")/photos"
VIDEOS_DIR="$(dirname "$0")/videos"
ORIGINALS_DIR="$PHOTOS_DIR/originals"

mkdir -p "$ORIGINALS_DIR"

echo "=== Converting Photos ==="
cd "$PHOTOS_DIR" || exit 1

# Convert HEIC to JPG first
for file in *.heic *.HEIC 2>/dev/null; do
    [ -f "$file" ] || continue
    newname="${file%.*}.jpg"
    echo "  HEIC → JPG: $file → $newname"
    sips -s format jpeg "$file" --out "$newname" 2>/dev/null
    mv "$file" "$ORIGINALS_DIR/"
done

# Convert all JPG/JPG to clean web JPEGs
for file in *.jpg *.JPG 2>/dev/null; do
    [ -f "$file" ] || continue
    [[ "$file" == *-thumb* ]] && continue
    [[ "$file" == *Thumbnail* ]] && continue
    
    # Backup original
    [ ! -f "$ORIGINALS_DIR/$file" ] && cp "$file" "$ORIGINALS_DIR/$file"
    
    # Convert: strip metadata, cap resolution at 1920px, good quality
    echo "  Converting: $file"
    ffmpeg -y -i "$file" \
        -vf "scale='min(1920,iw)':'min(1920,ih)':force_original_aspect_ratio=decrease" \
        -q:v 3 -map_metadata -1 \
        "converted_${file}" 2>/dev/null \
    && mv "converted_${file}" "$file"
    
    # Rename .JPG to .jpg
    if [[ "$file" == *.JPG ]]; then
        mv "$file" "${file%.JPG}.jpg"
    fi
done

echo ""
echo "=== Creating Video Thumbnails ==="
cd "$VIDEOS_DIR" || exit 1

for file in *.MOV *.mov *.mp4 *.MP4 2>/dev/null; do
    [ -f "$file" ] || continue
    thumbname="${file%.*} - Thumbnail.jpg"
    thumbpath="$PHOTOS_DIR/$thumbname"
    
    if [ ! -f "$thumbpath" ]; then
        echo "  Creating thumbnail: $thumbname"
        ffmpeg -y -i "$file" -vf "scale=600:-1" -vframes 1 -q:v 2 -update 1 "$thumbpath" 2>/dev/null
    else
        echo "  Thumbnail exists: $thumbname"
    fi
done

echo ""
echo "=== Done! ==="
echo "All photos are now web-compatible."
echo "Originals backed up in: photos/originals/"
