export const optimizeImage = (imageFile, maxWidth = 800, quality = 0.8) => {
  return new Promise((resolve, reject) => {
    if (!imageFile) {
      reject(new Error("No image file provided."));
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height *= maxWidth / width;
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (blob) {
              resolve(new File([blob], imageFile.name, {
                type: "image/webp",
                lastModified: Date.now(),
              }));
            } else {
              reject(new Error("Failed to create blob from canvas."));
            }
          },
          "image/webp",
          quality
        );
      };
      img.onerror = (error) => reject(error);
      img.src = event.target.result;
    };
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(imageFile);
  });
};


