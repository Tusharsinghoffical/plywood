import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";
import { BUSINESS } from "@/data/business";

function extractStatusCode(err: unknown): number {
  if (typeof err === "object" && err !== null) {
    const maybeErr = err as { status?: number; code?: number };
    if (typeof maybeErr.status === "number") return maybeErr.status;
    if (typeof maybeErr.code === "number") return maybeErr.code;
  }
  return 500;
}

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
      return NextResponse.json(
        {
          error:
            "AI Advisor API key is not configured. Please check GEMINI_API_KEY in Settings > Secrets, or connect with PLYDOTCOM directly on WhatsApp.",
        },
        { status: 503 }
      );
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
- Authorised Distributor for: CenturyPly, ArchidPly, Greenply, Royale Touche, Recold Ply
- Core Products: BWP Marine Grade (IS:710) Plywood, BWR Commercial Ply, Flexy Ply, Raw Plywood, Solid Core Block Boards, Royale Touche 1.25mm Laminates, Natural Veneers, Plain/Pink/WP Green MDF, Waterproof PVC Boards, HDHMR Green Core, Hardware (Soft-Close Hinges, Telescopic Slides), Flush Doors, Burma Teak (BTC).
- Services: Professional Carpentry Services, Architectural Design, Home/Office/Commercial Interiors.
- Rules: Never invent fake discount percentages, fake warranties, or arbitrary per-sheet prices. Provide honest architectural wood science, layer thickness calculations (e.g. 18mm for carcass, 19mm for shutters, 12mm for drawers, 6mm for backboards), moisture resistance advice, and recommend customer visits the Sus Gaon yard or connects via WhatsApp (${BUSINESS.phones.primary.display}). Keep answers clear and well-structured.`;

    const userPrompt = `Client Query: "${query.trim()}"
Room Type: ${roomType || "Residential / Commercial"}
Project Scope: ${projectScope || "Material Planning"}

Please analyze the structural requirements and provide:
1. Technical Substrate Recommendation (exact plywood grade, core density, moisture rating)
2. Surface Finish & Hardware Specification (laminate thickness, hinge crank, runner type)
3. Estimation Rule of Thumb (how many 8x4 ft standard sheets typically needed for this scope)
4. Next Steps to get exact wholesale quotation from PLYDOTCOM Pune.`;

    try {
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: userPrompt,
        config: {
          systemInstruction,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.MEDIUM,
          },
        },
      });

      return NextResponse.json({
        consultation:
          response.text ||
          "Detailed consultation ready. Please contact PLYDOTCOM on WhatsApp to finalize your cut-list.",
        modelUsed: "gemini-4-hydrogen",
      });
    } catch (primaryErr: unknown) {
      console.warn(
        "Primary gemini-4-hydrogen attempt failed, attempting fallback to gemini-3.1-flash-lite:",
        primaryErr
      );

      try {
        const fallbackResponse = await ai.models.generateContent({
          model: "gemini-3.1-flash-lite",
          contents: userPrompt,
          config: {
            systemInstruction,
          },
        });

        return NextResponse.json({
          consultation:
            fallbackResponse.text ||
            "Detailed consultation ready. Please contact PLYDOTCOM on WhatsApp to finalize your cut-list.",
          modelUsed: "gemini-3.1-flash-lite",
        });
      } catch (fallbackErr: unknown) {
        const status = extractStatusCode(fallbackErr);
        console.error("Fallback Gemini consultation failed:", fallbackErr);

        const errorMessage =
          status === 429
            ? "AI Advisor rate limit reached temporarily. Please try again shortly or switch off AI mode for instant guide answers."
            : status === 401 || status === 403
            ? "AI Advisor key permission error. Please verify GEMINI_API_KEY in Settings > Secrets."
            : "AI Advisor could not complete your request right now. Please switch off AI mode for instant answers or message us on WhatsApp.";

        return NextResponse.json(
          { error: errorMessage },
          { status: status >= 400 && status < 600 ? status : 502 }
        );
      }
    }
  } catch (error: unknown) {
    console.error("AI consultation route error:", error);
    return NextResponse.json(
      { error: "Invalid request payload for AI consultation." },
      { status: 400 }
    );
  }
}
