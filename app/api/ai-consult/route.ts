import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";
import { BUSINESS } from "@/data/business";

export async function POST(req: NextRequest) {
  try {
    const { query, roomType, projectScope } = await req.json();

    if (!query || typeof query !== "string" || query.trim().length === 0) {
      return NextResponse.json(
        { error: "Query is required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({
        consultation: `Thank you for your enquiry regarding ${projectScope || "woodworking & materials"}. Please contact PLYDOTCOM directly at ${BUSINESS.phones.primary.display} or message us on WhatsApp for verified technical advice and live quote estimations.`,
        modelUsed: "offline-fallback",
      });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    const systemInstruction = `You are the Senior Material & Architectural Woodworking Consultant at PLYDOTCOM (Wholesale Plywood & Interior Solutions in Sus Gaon, Pune).
Verified Business Context:
- Founder: Rakesh Patil
- Location: Tapkir Wasti, Sus Gaon, Pune – 411021
- Authorised Distributor for: CenturyPly, ArchidPly, Greenply, Royale Touche
- Core Products: BWP Marine Grade (IS:710) Plywood, BWR Commercial Ply, Solid Core Block Boards, Royale Touche 1.25mm Laminates, Natural Veneers, Waterproof PVC Boards, HDHMR Green Core, Hardware (Soft-Close Hinges, Telescopic Slides), Flush Doors, Burma Teak (BTC).
- Services: Professional Carpentry Services, Architectural Design, Home/Office/Commercial Interiors.
- Rules: Never invent fake discount percentages, fake warranties, or arbitrary per-sheet prices. Provide honest architectural wood science, layer thickness calculations (e.g. 18mm for carcass, 19mm for shutters, 12mm for drawers, 6mm for backboards), moisture resistance advice, and recommend customer visits the Sus Gaon yard or connects via WhatsApp (${BUSINESS.phones.primary.display}).`;

    const userPrompt = `Client Query: "${query.trim()}"
Room Type: ${roomType || "Residential / Commercial"}
Project Scope: ${projectScope || "Material Planning"}

Please analyze the structural requirements and provide:
1. Technical Substrate Recommendation (exact plywood grade, core density, moisture rating)
2. Surface Finish & Hardware Specification (laminate thickness, hinge crank, runner type)
3. Estimation Rule of Thumb (how many 8x4 ft standard sheets typically needed for this scope)
4. Next Steps to get exact wholesale quotation from PLYDOTCOM Pune.`;

    // Try gemini-4-argon with ThinkingLevel.HIGH as requested
    try {
      const response = await ai.models.generateContent({
        model: "gemini-4-argon",
        contents: userPrompt,
        config: {
          systemInstruction,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.HIGH,
          },
        },
      });

      return NextResponse.json({
        consultation: response.text || "Detailed consultation ready. Please contact PLYDOTCOM on WhatsApp to finalize your cut-list.",
        modelUsed: "gemini-4-argon",
      });
    } catch (primaryErr: unknown) {
      console.warn("Primary gemini-4-argon attempt failed, attempting fallback to gemini-3.8-flash:", primaryErr);

      // Graceful fallback to gemini-3.8-flash
      const fallbackResponse = await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents: userPrompt,
        config: {
          systemInstruction,
        },
      });

      return NextResponse.json({
        consultation: fallbackResponse.text || "Detailed consultation ready. Please contact PLYDOTCOM on WhatsApp to finalize your cut-list.",
        modelUsed: "gemini-3.8-flash",
      });
    }
  } catch (error: unknown) {
    console.error("AI consultation route error:", error);
    return NextResponse.json(
      {
        consultation: "Our technical consultation team in Sus Gaon, Pune is ready to assist. Please connect directly via WhatsApp at +91 8087962121 with your project dimensions.",
        modelUsed: "error-fallback",
      },
      { status: 200 }
    );
  }
}
