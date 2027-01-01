import { useEffect } from "react";

const EMBED_SCRIPT_ID = "nurtureapp-webform-embed";

export default function Form() {
  useEffect(() => {
    if (document.getElementById(EMBED_SCRIPT_ID)) {
      return;
    }

    const script = document.createElement("script");
    script.id = EMBED_SCRIPT_ID;
    script.src = "https://my.nurtureapp.in/webform-embed.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 p-4 sm:p-6">
      <form id="api-form" data-formID="7789cb51-67d9-44ab-832a-6dbeb43c2cf7" />
    </main>
  );
}