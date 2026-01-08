"use server";

import { InferenceClient } from "@huggingface/inference";

const hf = new InferenceClient(process.env.HF_TOKEN!);

export const getImageAnalysis = async (image: File) => {
  try {
    const response = await hf.imageToText({
      model: "black-forest-labs/FLUX.1-dev",
      inputs: image, // ✅ File / Blob
    });

    console.log("Response:", response);
    return response;
  } catch (e) {
    console.error(e);
    throw new Error("Failed to analyze image");
  }
};
