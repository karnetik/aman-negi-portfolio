import React from "react";
import { renderToBuffer } from "@react-pdf/renderer";
import ResumeDocument from "./ResumeDocument";

export async function GET() {
  try {
    const pdf = await renderToBuffer(
      React.createElement(ResumeDocument)
    );

    return new Response(new Uint8Array(pdf), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition":
          'attachment; filename="Aman-Negi-Resume.pdf"',
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Resume generation failed:", error);

    return Response.json(
      { error: "Unable to generate resume." },
      { status: 500 }
    );
  }
}
