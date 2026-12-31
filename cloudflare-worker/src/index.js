const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });
    if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
    if (!env.GEMINI_API_KEY) return json({ error: 'AI service is not configured yet.' }, 503);

    try {
      const body = await request.json();
      const question = String(body.message || '').trim().slice(0, 1200);
      if (!question) return json({ error: 'Please enter a question.' }, 400);

      const system = `You are the bilingual Hindi/English admission assistant for Career Computer Academy.
Academy: Career Computer Academy.
Courses: PGDCA, DCA, Basic Computer, Data Entry Operator, CPCT Hindi & English Typing, MS Office, Advanced Excel, Tally Prime with GST, AutoCAD, Internet & Email, Computer Fundamentals, Office Assistant Skills.
Training: Online and classroom.
Address: Chhatrachhaya Colony, near Narayandas School, Pithampur, Dhar, Madhya Pradesh.
Phone: 79990 61439 and 91721 52822.
Do not invent fees, discounts, durations, schedules, accreditation, placement guarantees or seat availability. If asked, say to confirm directly with the academy. Keep answers concise and helpful.`;

      const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=' + encodeURIComponent(env.GEMINI_API_KEY), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents: [{ role: 'user', parts: [{ text: question }] }] })
      });
      if (!response.ok) return json({ error: 'AI service temporarily unavailable.' }, 502);
      const data = await response.json();
      const answer = data.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('').trim();
      return json({ answer: answer || 'Please contact the academy for help.' });
    } catch {
      return json({ error: 'Unable to process the question. Please try again.' }, 400);
    }
  }
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
}
