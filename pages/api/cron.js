// This runs daily via Vercel Cron Jobs
// Add to vercel.json: { "crons": [{ "path": "/api/cron", "schedule": "0 6 * * *" }] }

export default async function handler(req, res) {
  // Verify this is called by Vercel Cron (not a random visitor)
  if (req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const topics = [
    'kitchen cleaning hacks',
    'garden pest control tips',
    'DIY home repair hacks',
    'bathroom cleaning tricks',
    'tech home setup tips',
  ];

  // Pick a random topic for today
  const topic = topics[new Date().getDay() % topics.length];

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 2000,
        system: `You are a home hacks researcher. Generate 5 genuinely useful, viral-worthy home hacks for the given topic. Return ONLY valid JSON array: [{"title":"...","category":"Kitchen|Cleaning|Garden|DIY|Tech & Home","problem":"what triggers this search","solution":"clear 1-2 sentence solution","products":["product1","product2"],"youtubeQuery":"search+query","tags":["tag1","tag2","tag3"],"affiliatePotential":"low|medium|high"}]`,
        messages: [{ role: 'user', content: `Generate 5 home hacks for topic: "${topic}"` }],
      }),
    });

    const data = await response.json();
    const text = data.content?.[0]?.text || '[]';
    const hacks = JSON.parse(text.replace(/```json|```/g, '').trim());

    // In production: save to Supabase here
    // const { createClient } = require('@supabase/supabase-js')
    // const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY)
    // await supabase.from('hacks').insert(hacks)

    res.status(200).json({
      success: true,
      topic,
      hacksGenerated: hacks.length,
      hacks,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
