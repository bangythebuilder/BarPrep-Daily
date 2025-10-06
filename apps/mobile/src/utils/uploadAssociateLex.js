import { uploadImageFromUrl } from './uploadImage';

export const uploadAndSetAssociateLex = async () => {
  try {
    console.log('Starting Associate Lex image upload...');
    
    const tempUrl = 'https://sdmntprnorthcentralus.oaiusercontent.com/files/00000000-24ac-622f-a6c5-53677dbc2e74/raw?se=2025-10-01T18%3A28%3A44Z&sp=r&sv=2024-08-04&sr=b&scid=fd67b43d-ec82-5939-a242-df822d617e7e&skoid=b0fd38cc-3d33-418f-920e-4798de4acdd1&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-10-01T10%3A55%3A18Z&ske=2025-10-02T10%3A55%3A18Z&sks=b&skv=2024-08-04&sig=t1DuvCxtIRlrDXhLszTHhXGPbGTdVmMyStfHgkZzQww%3D';
    
    const permanentUrl = await uploadImageFromUrl(tempUrl, 'associate-lex.png');
    
    console.log('Associate Lex image uploaded successfully:', permanentUrl);
    return permanentUrl;
    
  } catch (error) {
    console.error('Failed to upload Associate Lex image:', error);
    throw new Error('Could not upload Associate Lex image. The temporary URL may have expired.');
  }
};