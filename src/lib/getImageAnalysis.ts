"use server";
import { InferenceClient } from "@huggingface/inference";

const hf = new InferenceClient(process.env.HF_TOKEN);

export const getImageAnalysis = async (imageUrl: FormData) => {
  try {
    const response = await hf.imageToText({
      model: "black-forest-labs/FLUX.1-dev",
      inputs: imageUrl as unknown as string,
    });
    console.log("Working");
    console.log("Response: ", response);
    // return response;
  } catch (e) {
    console.error(e);
    // throw new Error("Failed to analyze image");
  }
};
