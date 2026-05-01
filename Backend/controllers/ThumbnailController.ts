import { Request,Response } from "express"
import Thumbnail from "../models/Thumbnail.js";
import { title } from "node:process";
import { GenerateContentConfig } from "@google/genai";
import ai from "../configs/ai.js";
import path from "node:path";
import fs from 'fs';
import {v2 as cloudinary} from 'cloudinary'
const stylePrompts = {
  
  'Bold & Graphic': 'eye-catching thumbnail, bold typography, vibrant colors, expressive facial reaction, dramatic lighting, high contrast, click-worthy composition, professional style',
  
  'Tech/Futuristic': 'futuristic thumbnail, sleek modern design, digital UI elements, glowing accents, holographic effects, cyber-tech aesthetic, sharp lighting, high-tech atmosphere',
  
  'Minimalist': 'minimalist thumbnail, clean layout, simple shapes, limited color palette, plenty of negative space, modern flat design, clear focal point',
  
  'Photorealistic': 'photorealistic thumbnail, ultra-realistic lighting, natural skin tones, candid moment, DSLR-style photography, lifestyle realism, shallow depth of field',
  
  'Illustrated': 'illustrated thumbnail, custom digital illustration, stylized characters, bold outlines, vibrant colors, creative cartoon or vector art style'

}
const colorSchemeDescriptions = {
  vibrant: 'vibrant and energetic colors, high saturation, bold contrasts, eye-catching palette',
  
  sunset: 'warm sunset tones, orange pink and purple hues, soft gradients, cinematic glow',
  
  forest: 'natural green tones, earthy colors, calm and organic palette, fresh atmosphere',
  
  neon: 'neon glow effects, electric blues and pinks, cyberpunk lighting, high contrast glow',
  
  purple: 'purple-dominant color palette, magenta and violet tones, modern and stylish mood',
  
  monochrome: 'black and white color scheme, high contrast, dramatic lighting, timeless aesthetic',
  
  ocean: 'cool blue and teal tones, aquatic color palette, fresh and clean atmosphere',
  
  pastel: 'soft pastel colors, low saturation, gentle tones, calm and friendly aesthetic'
};



// Set to true to use AI generation, false for demo mode
const USE_AI = true;

export const generateThumbnail = async(req:Request, res:Response)=>{
try{
    const {userId} = req.session;
    const {
        title,prompt: user_prompt,
        style,aspect_ratio,color_scheme,
        text_overlay
    } = req.body;

if (USE_AI) {
    // --- REAL AI GENERATION ---
    const thumbnail = await Thumbnail.create({
        userId, title, prompt_used: user_prompt, user_prompt,
        style, aspect_ratio, color_scheme, text_overlay, isGenerating: true
    })
    const model='gemini-2.5-flash-image';
    const generationConfig: GenerateContentConfig = {
       maxOutputTokens:32768, temperature:1, topP:0.95,
       responseModalities:['IMAGE'],
       imageConfig:{ aspectRatio: aspect_ratio ||'16:9', imageSize: '1k' }
    };
    let prompt = `Create a ${stylePrompts[style as keyof typeof stylePrompts]} for: "${title}"`
    if(color_scheme){ prompt+= `Use a ${colorSchemeDescriptions[color_scheme as keyof typeof colorSchemeDescriptions]} color scheme` }
    if(user_prompt){ prompt += `Additional details: ${user_prompt}. ` }
    prompt += `The thumbnail should be ${aspect_ratio}, visually stunning, and designed to maximize click-through rate.`
    const response: any = await ai.models.generateContent({ model, contents: [prompt], config: generationConfig })
    if(!response?.candidates?.[0].content?.parts){ throw new Error('unexpected response') }
    const parts = response.candidates[0].content.parts;
    let finalBuffer: Buffer | null = null;
    for(const part of parts){ if(part.inlineData){ finalBuffer = Buffer.from(part.inlineData.data,'base64'); } }
    const filename = `final-output-${Date.now()}.png`;
    const filePath = path.join('images',filename);
    fs.mkdirSync('images',{recursive:true})
    fs.writeFileSync(filePath,finalBuffer!);
    const uploadResult = await cloudinary.uploader.upload(filePath,{resource_type:'image'})
    thumbnail.image_url = uploadResult.url;
    thumbnail.isGenerating = false;
    await thumbnail.save()
    res.json({message:"thumbnail generated", thumbnail})
    fs.unlinkSync(filePath)

} else {
    // --- DEMO MODE: Pre-generated thumbnails ---
    const demoImages = [
        'http://localhost:5173/demo/react-thumb.png',
        'http://localhost:5173/demo/python-thumb.png',
        'http://localhost:5173/demo/design-thumb.png',
        'http://localhost:5173/demo/sleep-thumb.png',
    ];

    // Smart pick based on title keywords
    let imageUrl = demoImages[Math.floor(Math.random() * demoImages.length)];
    const titleLower = (title || '').toLowerCase();
    if (titleLower.includes('react') || titleLower.includes('javascript') || titleLower.includes('js')) {
        imageUrl = demoImages[0];
    } else if (titleLower.includes('python') || titleLower.includes('code') || titleLower.includes('programming')) {
        imageUrl = demoImages[1];
    } else if (titleLower.includes('design') || titleLower.includes('ui') || titleLower.includes('ux')) {
        imageUrl = demoImages[2];
    } else if (titleLower.includes('sleep') || titleLower.includes('tips') || titleLower.includes('health') || titleLower.includes('habit')) {
        imageUrl = demoImages[3];
    }

    // Simulate generation delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    const thumbnail = await Thumbnail.create({
        userId, title, prompt_used: user_prompt, user_prompt,
        style, aspect_ratio, color_scheme, text_overlay,
        isGenerating: false, image_url: imageUrl
    });

    res.json({message:"thumbnail generated", thumbnail})
}

}
 catch(error:any) {
    console.log(error)
    res.status(500).json({ message: error.message});
}

}

//for thumbnail deleteitng
export const deleteThumbnail = async(req:Request, res:Response)=>{
try{
const {id} = req.params;
const {userId} = req.session;
await Thumbnail.findOneAndDelete({_id:id,userId})
res.json({message:"thumbnail delted"})

}
 catch(error:any) {
    console.log(error)
    res.status(500).json({ message: error.message});
}

}