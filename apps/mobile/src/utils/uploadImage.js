export const uploadImageFromUrl = async (imageUrl, fileName) => {
  try {
    // Download the image from the temporary URL
    const response = await fetch(imageUrl);
    if (!response.ok) {
      throw new Error("Failed to download image");
    }

    const blob = await response.blob();

    // Create FormData to upload to your server
    const formData = new FormData();
    formData.append("file", blob, fileName);

    // Upload to your server's upload endpoint
    const uploadResponse = await fetch("/api/utils/upload", {
      method: "POST",
      body: formData,
    });

    if (!uploadResponse.ok) {
      throw new Error("Failed to upload image");
    }

    const result = await uploadResponse.json();
    return result.url; // Return the permanent URL
  } catch (error) {
    console.error("Error uploading image:", error);
    throw error;
  }
};

// Helper function to upload the Associate Lex image
export const uploadAssociateLexImage = async () => {
  const tempUrl =
    "https://sdmntprnorthcentralus.oaiusercontent.com/files/00000000-24ac-622f-a6c5-53677dbc2e74/raw?se=2025-10-01T18%3A28%3A44Z&sp=r&sv=2024-08-04&sr=b&scid=fd67b43d-ec82-5939-a242-df822d617e7e&skoid=b0fd38cc-3d33-418f-920e-4798de4acdd1&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-10-01T10%3A55%3A18Z&ske=2025-10-02T10%3A55%3A18Z&sks=b&skv=2024-08-04&sig=t1DuvCxtIRlrDXhLszTHhXGPbGTdVmMyStfHgkZzQww%3D";

  return await uploadImageFromUrl(tempUrl, "associate-lex.png");
};

// Helper function to upload the Partner Lex image
export const uploadPartnerLexImage = async () => {
  const tempUrl =
    "https://sdmntprnorthcentralus.oaiusercontent.com/files/00000000-1b9c-622f-88c2-4e6c3f0fb2b2/raw?se=2025-10-01T18%3A28%3A44Z&sp=r&sv=2024-08-04&sr=b&scid=67dd0e15-e530-521d-80ac-7d2484286d95&skoid=b0fd38cc-3d33-418f-920e-4798de4acdd1&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-09-30T23%3A10%3A55Z&ske=2025-10-01T23%3A10%3A55Z&sks=b&skv=2024-08-04&sig=iECrC16fwKc0hajrg00R2C2UNjq6MbpHJmuMZ9XMcqQ%3D";

  return await uploadImageFromUrl(tempUrl, "partner-lex.png");
};
