import { useState, useRef } from 'react';
import Head from 'next/head';

const CATEGORIES = ['All', 'Kitchen', 'Cleaning', 'Garden', 'DIY', 'Tech & Home'];

const HACKS = [
  { id: 1, category: 'Kitchen', title: 'Stop a pot from boiling over', problem: 'pot boiling over overflow stovetop', solution: 'Lay a wooden spoon flat across the top of the pot. The spoon disrupts the surface tension of the bubbles and prevents them from spilling over.', youtubeQuery: 'wooden+spoon+prevent+pot+boiling+over+hack', tags: ['cooking', 'stovetop', 'pasta', 'boiling'], products: ['wooden spoon'] },
  { id: 2, category: 'Kitchen', title: 'Peel hard-boiled eggs in seconds', problem: 'hard boiled egg peeling shell stuck', solution: 'Transfer eggs immediately to ice-cold water for 10 minutes after boiling. The rapid cooling shrinks the egg inside the shell, making it peel effortlessly.', youtubeQuery: 'peel+hard+boiled+eggs+perfectly+hack', tags: ['eggs', 'peeling', 'boiling', 'breakfast'], products: [] },
  { id: 3, category: 'Kitchen', title: 'Peel a whole head of garlic instantly', problem: 'peeling garlic cloves skin annoying slow', solution: 'Place the garlic head between two metal bowls, seal them together and shake vigorously for 20 seconds. The skins fall right off.', youtubeQuery: 'peel+garlic+instantly+two+bowls+hack', tags: ['garlic', 'peeling', 'cooking', 'prep'], products: ['mixing bowls'] },
  { id: 4, category: 'Kitchen', title: 'Revive stale bread', problem: 'stale bread hard dry old', solution: 'Wet your hands and rub them over the bread crust. Place it in a 200°C oven for 5–8 minutes. Steam re-crisps the crust and softens the inside.', youtubeQuery: 'revive+stale+bread+oven+hack', tags: ['bread', 'stale', 'baking', 'leftover'], products: [] },
  { id: 5, category: 'Kitchen', title: 'Cut onions without crying', problem: 'onion cutting eyes burning tears crying', solution: 'Chill the onion in the freezer for 15 minutes before cutting. Cold slows the release of the irritating enzyme. Keep the root end intact while cutting.', youtubeQuery: 'cut+onions+without+crying+hack', tags: ['onion', 'cutting', 'eyes', 'cooking'], products: [] },
  { id: 6, category: 'Kitchen', title: 'Ripen an avocado overnight', problem: 'avocado hard unripe not ready', solution: 'Place the avocado in a paper bag with a banana. The banana releases ethylene gas which accelerates the avocado\'s ripening. Leave overnight.', youtubeQuery: 'ripen+avocado+fast+overnight+hack', tags: ['avocado', 'ripening', 'banana', 'fruit'], products: [] },
  { id: 7, category: 'Kitchen', title: 'Soften butter in 5 minutes', problem: 'butter hard cold frozen need soft', solution: 'Fill a glass with hot water, wait 1 minute, pour out the water, and place the warm glass upside down over your cold butter for 5 minutes.', youtubeQuery: 'soften+butter+quickly+warm+glass+hack', tags: ['butter', 'baking', 'softening', 'quick'], products: [] },
  { id: 8, category: 'Kitchen', title: 'Keep herbs fresh for 2 weeks', problem: 'herbs wilting dying fridge fresh basil parsley', solution: 'Trim the stems and place herbs in a glass of water like flowers. Cover loosely with a plastic bag and refrigerate. Change water every 3 days.', youtubeQuery: 'keep+fresh+herbs+longer+fridge+hack', tags: ['herbs', 'fresh', 'storage', 'basil', 'parsley'], products: [] },
  { id: 9, category: 'Cleaning', title: 'Clean the microwave effortlessly', problem: 'microwave dirty food splatter stains crusty', solution: 'Place a bowl of water with sliced lemon inside the microwave. Heat on high for 3 minutes. Let steam sit 5 minutes — grime wipes off with zero scrubbing.', youtubeQuery: 'clean+microwave+lemon+steam+hack', tags: ['microwave', 'cleaning', 'lemon', 'kitchen'], products: ['microwave-safe bowl'] },
  { id: 10, category: 'Cleaning', title: 'Descale a showerhead overnight', problem: 'showerhead blocked limescale low pressure calcium', solution: 'Fill a plastic bag with white vinegar and rubber-band it around the showerhead fully submerged. Leave overnight — acid dissolves all mineral deposits.', youtubeQuery: 'clean+showerhead+vinegar+bag+overnight+hack', tags: ['shower', 'limescale', 'vinegar', 'bathroom'], products: ['white vinegar', 'rubber bands'] },
  { id: 11, category: 'Cleaning', title: 'Remove permanent marker from any surface', problem: 'permanent marker sharpie stain surface furniture wall', solution: 'Apply rubbing alcohol (isopropyl) to a cloth and rub the mark. On fabric, apply and blot — never rub. Works on most non-porous surfaces.', youtubeQuery: 'remove+permanent+marker+rubbing+alcohol+hack', tags: ['marker', 'stain', 'sharpie', 'cleaning'], products: ['isopropyl alcohol'] },
  { id: 12, category: 'Cleaning', title: 'Unclog any drain naturally', problem: 'drain blocked clogged slow sink bathroom kitchen', solution: 'Pour half a cup of baking soda down the drain, then half a cup of white vinegar. Cover and wait 30 minutes. Flush with a full kettle of boiling water.', youtubeQuery: 'unclog+drain+baking+soda+vinegar+hack', tags: ['drain', 'clog', 'plumbing', 'sink'], products: ['baking soda', 'white vinegar'] },
  { id: 13, category: 'Cleaning', title: 'Clean grout without harsh chemicals', problem: 'grout dirty black stained bathroom tiles', solution: 'Apply a paste of baking soda and water to grout lines, then spray with white vinegar. The fizzing lifts dirt. Scrub with an old toothbrush and rinse.', youtubeQuery: 'clean+grout+baking+soda+vinegar+hack', tags: ['grout', 'tiles', 'bathroom', 'baking soda'], products: ['baking soda', 'old toothbrush'] },
  { id: 14, category: 'Cleaning', title: 'Eliminate fridge odors permanently', problem: 'fridge smells bad odor food smell', solution: 'Place an open box of baking soda in the back of the fridge — it absorbs odors for up to 3 months. Wipe shelves with white vinegar for immediate results.', youtubeQuery: 'remove+fridge+odor+baking+soda+hack', tags: ['fridge', 'odor', 'smell', 'baking soda'], products: ['baking soda'] },
  { id: 15, category: 'Garden', title: 'Kill weeds naturally without chemicals', problem: 'weeds garden natural organic no chemicals', solution: 'Spray undiluted white vinegar directly onto weeds on a sunny day. The acetic acid destroys the plant\'s cell structure. Best on hot days for maximum effect.', youtubeQuery: 'kill+weeds+white+vinegar+natural+hack', tags: ['weeds', 'garden', 'natural', 'vinegar', 'organic'], products: ['white vinegar', 'spray bottle'] },
  { id: 16, category: 'Garden', title: 'Keep cats out of your garden', problem: 'cats digging garden bed plants disturbing', solution: 'Scatter orange and lemon peels across the soil — cats hate citrus. Refresh weekly. Also works with coffee grounds or plastic forks tines-up in the soil.', youtubeQuery: 'keep+cats+out+garden+natural+hack', tags: ['cats', 'garden', 'citrus', 'deterrent'], products: [] },
  { id: 17, category: 'Garden', title: 'Make any plant grow faster with eggshells', problem: 'plant growing slow weak fertilizer garden', solution: 'Crush eggshells and work into soil around plants. The calcium carbonate and minerals slowly release nutrients, strengthening roots and improving soil pH.', youtubeQuery: 'eggshells+fertilizer+garden+plants+grow+faster', tags: ['fertilizer', 'plants', 'eggshells', 'garden'], products: [] },
  { id: 18, category: 'Garden', title: 'Stop slugs from destroying your plants', problem: 'slugs snails eating plants garden holes leaves', solution: 'Bury small containers level with the soil and fill with cheap beer. Slugs are attracted to yeast, fall in and drown. Replace every few days. 100% organic.', youtubeQuery: 'slug+trap+beer+garden+hack+organic', tags: ['slugs', 'pest', 'garden', 'organic', 'beer'], products: [] },
  { id: 19, category: 'Garden', title: 'Revive a dying houseplant', problem: 'houseplant dying wilting yellow leaves overwatered', solution: 'Check drainage first — 90% of dying plants are overwatered. Stick a finger 5cm into soil. If damp: don\'t water. Remove yellow leaves and move to brighter indirect light.', youtubeQuery: 'revive+dying+houseplant+save+hack', tags: ['houseplant', 'dying', 'wilting', 'watering'], products: [] },
  { id: 20, category: 'DIY', title: 'Remove a stripped screw instantly', problem: 'stripped screw stuck won\'t turn remove', solution: 'Place a wide rubber band flat over the stripped screw head. Push your screwdriver in with firm pressure and turn. The rubber fills stripped gaps and grips perfectly.', youtubeQuery: 'remove+stripped+screw+rubber+band+hack', tags: ['screw', 'stripped', 'DIY', 'tools'], products: ['rubber bands', 'screwdriver'] },
  { id: 21, category: 'DIY', title: 'Fix a squeaky door in 30 seconds', problem: 'door squeaking hinge noise annoying creaking', solution: 'Apply WD-40, petroleum jelly, or even olive oil directly to the door hinges. Open and close several times to work it in. No disassembly needed.', youtubeQuery: 'fix+squeaky+door+hinge+hack+WD40', tags: ['door', 'squeaky', 'hinge', 'noise', 'DIY'], products: ['WD-40'] },
  { id: 22, category: 'DIY', title: 'Fill nail holes in walls for free', problem: 'nail hole wall patch fix paint plaster', solution: 'Apply a small amount of white toothpaste to fill the hole. Let dry completely (2 hours), sand lightly, and paint over. Works for holes up to 5mm.', youtubeQuery: 'fix+nail+holes+wall+toothpaste+hack', tags: ['wall', 'nail hole', 'paint', 'DIY', 'repair'], products: ['toothpaste', 'sandpaper'] },
  { id: 23, category: 'DIY', title: 'Unstick a jammed zipper', problem: 'zipper stuck broken won\'t move jammed', solution: 'Rub a pencil back and forth over the zipper teeth — graphite acts as a dry lubricant. Also works with bar soap, beeswax or lip balm. Move zipper slowly at first.', youtubeQuery: 'fix+stuck+zipper+pencil+graphite+hack', tags: ['zipper', 'stuck', 'jammed', 'repair', 'DIY'], products: [] },
  { id: 24, category: 'DIY', title: 'Drill holes with zero mess', problem: 'drilling wall dust mess falling floor cleanup', solution: 'Fold a sticky note in half to create a pocket and tape it below where you will drill. It catches all the dust. Peel off and bin when done.', youtubeQuery: 'drill+wall+no+dust+mess+sticky+note+hack', tags: ['drilling', 'dust', 'wall', 'DIY', 'clean'], products: ['sticky notes', 'drill'] },
  { id: 25, category: 'DIY', title: 'Find a wall stud without a special tool', problem: 'wall stud find locate where hang heavy picture shelf', solution: 'Knock on the wall and listen for the sound to change from hollow to solid — that is a stud. Confirm by running a strong magnet along the wall to find the screws inside.', youtubeQuery: 'find+wall+stud+without+stud+finder+hack', tags: ['stud', 'wall', 'hanging', 'shelf', 'DIY'], products: ['strong magnet'] },
  { id: 26, category: 'Tech & Home', title: 'Stop your laptop from overheating', problem: 'laptop overheating hot fan loud slow heat', solution: 'Elevate the back of the laptop on a book or stand to allow airflow underneath. Clean vents with compressed air. Never use on beds or soft surfaces.', youtubeQuery: 'laptop+overheating+fix+cooling+hack', tags: ['laptop', 'overheating', 'cooling', 'computer'], products: ['laptop stand', 'compressed air'] },
  { id: 27, category: 'Tech & Home', title: 'Boost your WiFi signal for free', problem: 'wifi weak slow signal bad internet speed', solution: 'Move your router to the most central, elevated, open position in your home. Keep away from microwaves. Switch to 5GHz band for speed, 2.4GHz for range.', youtubeQuery: 'improve+wifi+signal+speed+free+hack', tags: ['wifi', 'internet', 'router', 'signal', 'speed'], products: ['wifi router'] },
  { id: 28, category: 'Tech & Home', title: 'Save a water-damaged phone', problem: 'phone dropped water wet submerged swimming pool', solution: 'Immediately power off. Never charge or apply heat. Pat dry and place in a bag of silica gel packets (from shoeboxes) for 48 hours. Rice is less effective.', youtubeQuery: 'save+water+damaged+phone+silica+hack', tags: ['phone', 'water', 'damage', 'wet', 'repair'], products: ['silica gel packets'] },
  { id: 29, category: 'Tech & Home', title: 'Boost your TV antenna signal', problem: 'tv antenna weak signal channels missing poor reception', solution: 'Position antenna near a window facing broadcast towers. Elevate as high as possible. Adding aluminum foil reflectors behind it can amplify signal by 20–30%.', youtubeQuery: 'improve+TV+antenna+signal+hack+tin+foil', tags: ['TV', 'antenna', 'signal', 'reception'], products: ['TV antenna', 'aluminum foil'] },
  { id: 30, category: 'Tech & Home', title: 'Organize all cables once and forever', problem: 'cables tangled messy charger headphones cords', solution: 'Use empty toilet paper rolls as individual cable organizers — label each one. For travel cables, wrap in a figure-8 and secure with a velcro tie.', youtubeQuery: 'organize+cables+cords+home+hack', tags: ['cables', 'cords', 'tangle', 'organize'], products: ['velcro ties'] },
];

const CAT_COLORS = {
  Kitchen: ['#FDF0E6', '#A34E00'],
  Cleaning: ['#E8F4FD', '#1A5F8C'],
  Garden: ['#EAF4E2', '#2D6B1A'],
  DIY: ['#F4EAF9', '#6B2A9C'],
  'Tech & Home': ['#E6F0FA', '#1A3F8C'],
};

async function callClaude(system, userMsg) {
  const res = await fetch('/api/claude', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ system, messages: [{ role: 'user', content: userMsg }] }),
  });
  const data = await res.json();
  return data.text || '';
}

function safeJSON(text) {
  try { return JSON.parse(text.replace(/```json|```/g, '').trim()); }
  catch { return null; }
}

export default function HackMyHomes() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedHack, setSelectedHack] = useState(null);
  const [aiNote, setAiNote] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const fileRef = useRef();

  const base = activeCategory === 'All' ? HACKS : HACKS.filter(h => h.category === activeCategory);
  const display = results !== null ? results : base;

  async function handleSearch() {
    if (!query.trim()) return;
    setLoading(true); setSelectedHack(null); setResults(null); setAiNote('');
    try {
      const context = HACKS.map(h => `ID:${h.id} | ${h.title} | tags: ${h.tags.join(', ')}`).join('\n');
      const sys = `You are a home hacks assistant. Match user queries to hacks. Return ONLY valid JSON: {"ids":[up to 5 hack IDs most relevant],"explanation":"1-2 sentence plain English answer"}. No markdown.`;
      const raw = await callClaude(sys, `Query: "${query}"\n\nHacks:\n${context}`);
      const parsed = safeJSON(raw);
      if (parsed) {
        setResults(HACKS.filter(h => parsed.ids.includes(h.id)));
        setAiNote(parsed.explanation);
      } else {
        setResults(HACKS.filter(h => h.title.toLowerCase().includes(query.toLowerCase()) || h.tags.some(t => t.includes(query.toLowerCase()))));
      }
    } catch {
      setResults(HACKS.filter(h => h.tags.some(t => t.includes(query.toLowerCase()))));
    }
    setLoading(false);
  }

  async function handleImage(e) {
    const file = e.target.files[0]; if (!file) return;
    setLoading(true); setSelectedHack(null); setResults(null); setAiNote('');
    const reader = new FileReader();
    reader.onload = async (ev) => {
      setImagePreview(ev.target.result);
      const base64 = ev.target.result.split(',')[1];
      try {
        const context = HACKS.map(h => `ID:${h.id} | ${h.title} | tags: ${h.tags.join(', ')}`).join('\n');
        const res = await fetch('/api/claude', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            system: `Analyze the image, identify the home problem, find relevant hacks. Return ONLY valid JSON: {"problem":"what you see","ids":[up to 5 hack IDs],"explanation":"1-2 sentence solution"}`,
            messages: [{ role: 'user', content: [{ type: 'image', source: { type: 'base64', media_type: file.type, data: base64 } }, { type: 'text', text: `Hacks:\n${context}` }] }],
          }),
        });
        const data = await res.json();
        const parsed = safeJSON(data.text || '');
        if (parsed) {
          setResults(HACKS.filter(h => parsed.ids.includes(h.id)));
          setAiNote(`📷 ${parsed.problem} — ${parsed.explanation}`);
        }
      } catch { setResults(HACKS.slice(0, 6)); }
      setLoading(false);
    };
    reader.readAsDataURL(file);
  }

  function reset() {
    setQuery(''); setResults(null); setAiNote('');
    setImagePreview(null); setSelectedHack(null);
  }

  const catBadgeStyle = (cat) => {
    const [bg, color] = CAT_COLORS[cat] || ['#F1EFE8', '#444'];
    return { display: 'inline-block', fontSize: '0.68rem', fontWeight: '600', padding: '2px 8px', borderRadius: '20px', background: bg, color, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: 'Helvetica Neue, sans-serif' };
  };

  return (
    <>
      <Head>
        <title>HackMyHomes — Every Home Fix, Instantly Found</title>
        <meta name="description" content="Find instant solutions to any home problem. Search by text or upload a photo. Kitchen, cleaning, garden, DIY and tech hacks all in one place." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div style={{ fontFamily: 'Georgia, serif', background: '#FAF8F3', minHeight: '100vh', color: '#1C1A15' }}>

        {/* Header */}
        <div style={{ background: '#1C1A15', padding: '1.25rem 1.5rem' }}>
          <p style={{ fontSize: '1.5rem', fontWeight: '700', color: '#FAF8F3', margin: '0 0 2px', letterSpacing: '-0.5px' }}>🏠 HackMyHomes</p>
          <p style={{ fontSize: '0.72rem', color: '#9B9080', margin: 0, letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: 'Helvetica Neue, sans-serif' }}>Every home fix, instantly found</p>
        </div>

        <div style={{ padding: '1.25rem 1.25rem 0' }}>

          {/* Search bar */}
          <div style={{ background: '#fff', border: '1.5px solid #E8E2D6', borderRadius: '12px', padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '10px', boxShadow: '0 2px 12px rgba(28,26,21,0.06)' }}>
            <input
              style={{ border: 'none', outline: 'none', flex: 1, fontSize: '1rem', fontFamily: 'Georgia, serif', background: 'transparent', color: '#1C1A15' }}
              placeholder="Describe your problem… e.g. pot keeps boiling over"
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
            />
            <button onClick={() => fileRef.current.click()} title="Upload photo" style={{ background: 'none', border: '0.5px solid #D5CFC4', borderRadius: '8px', padding: '0.45rem 0.7rem', cursor: 'pointer', fontSize: '1rem' }}>📷</button>
            <button onClick={handleSearch} disabled={loading} style={{ background: '#D4680A', color: '#fff', border: 'none', borderRadius: '8px', padding: '0.6rem 1.2rem', fontFamily: 'Helvetica Neue, sans-serif', fontSize: '0.85rem', fontWeight: '500', cursor: 'pointer' }}>
              {loading ? '…' : 'Find Fix'}
            </button>
            <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImage} />
          </div>

          {/* AI note */}
          {aiNote && (
            <div style={{ background: '#FDF8F2', border: '0.5px solid #F0E4CE', borderRadius: '8px', padding: '0.75rem 1rem', marginTop: '0.75rem' }}>
              <p style={{ fontSize: '0.85rem', fontFamily: 'Helvetica Neue, sans-serif', color: '#4A3728', margin: 0, lineHeight: 1.6 }}>
                <strong style={{ color: '#A34E00' }}>AI: </strong>{aiNote}
              </p>
            </div>
          )}

          {/* Image preview */}
          {imagePreview && (
            <div style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <img src={imagePreview} alt="uploaded" style={{ width: '56px', height: '56px', objectFit: 'cover', borderRadius: '8px', border: '0.5px solid #E8E2D6' }} />
              <span style={{ fontSize: '0.8rem', color: '#6B6355', fontFamily: 'Helvetica Neue, sans-serif' }}>Photo analyzed</span>
            </div>
          )}

          {/* Category filter */}
          {!results && !loading && (
            <div style={{ display: 'flex', gap: '8px', marginTop: '1rem', flexWrap: 'wrap' }}>
              {CATEGORIES.map(c => (
                <button key={c} onClick={() => setActiveCategory(c)} style={{ padding: '0.38rem 1rem', borderRadius: '20px', fontSize: '0.8rem', fontFamily: 'Helvetica Neue, sans-serif', cursor: 'pointer', border: '1.5px solid', background: activeCategory === c ? '#1C1A15' : 'transparent', color: activeCategory === c ? '#FAF8F3' : '#6B6355', borderColor: activeCategory === c ? '#1C1A15' : '#D5CFC4' }}>{c}</button>
              ))}
            </div>
          )}

          {/* Back button */}
          {results && !loading && (
            <button onClick={reset} style={{ marginTop: '0.75rem', background: 'transparent', color: '#D4680A', border: '1.5px solid #D4680A', borderRadius: '8px', padding: '0.45rem 0.9rem', fontSize: '0.78rem', cursor: 'pointer', fontFamily: 'Helvetica Neue, sans-serif' }}>← Browse all hacks</button>
          )}
        </div>

        {/* Hack detail */}
        {selectedHack && (
          <div style={{ margin: '1rem 1.25rem 0', background: '#fff', border: '1.5px solid #D4680A', borderRadius: '14px', padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div>
                <span style={catBadgeStyle(selectedHack.category)}>{selectedHack.category}</span>
                <h1 style={{ fontSize: '1.25rem', fontWeight: '700', margin: '4px 0 0' }}>{selectedHack.title}</h1>
              </div>
              <button onClick={() => setSelectedHack(null)} style={{ background: 'none', border: 'none', fontSize: '1.4rem', cursor: 'pointer', color: '#9B9080' }}>×</button>
            </div>
            <div style={{ background: '#FAF8F3', borderRadius: '8px', padding: '1rem 1.1rem', marginBottom: '1.1rem' }}>
              <p style={{ fontSize: '0.7rem', fontFamily: 'Helvetica Neue, sans-serif', fontWeight: '600', color: '#6B6355', textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 6px' }}>The Solution</p>
              <p style={{ fontSize: '1rem', margin: 0, lineHeight: 1.7 }}>{selectedHack.solution}</p>
            </div>
            {selectedHack.products?.length > 0 && (
              <div style={{ marginBottom: '1.1rem' }}>
                <p style={{ fontSize: '0.7rem', fontFamily: 'Helvetica Neue, sans-serif', fontWeight: '600', color: '#6B6355', textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 8px' }}>You might need</p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {selectedHack.products.map(p => (
                    <a key={p} href={`https://www.amazon.com/s?k=${p.replace(/ /g, '+')}&tag=hackmyhomes-20`} target="_blank" rel="noreferrer" style={{ fontSize: '0.8rem', fontFamily: 'Helvetica Neue, sans-serif', background: '#FDF0E6', color: '#A34E00', padding: '4px 12px', borderRadius: '20px', border: '0.5px solid #F0D8C0' }}>🛒 {p}</a>
                  ))}
                </div>
              </div>
            )}
            <a href={`https://www.youtube.com/results?search_query=${selectedHack.youtubeQuery}`} target="_blank" rel="noreferrer" style={{ display: 'inline-block', background: '#D4680A', color: '#fff', borderRadius: '8px', padding: '0.6rem 1.2rem', fontSize: '0.85rem', fontFamily: 'Helvetica Neue, sans-serif', fontWeight: '500' }}>▶ Watch on YouTube</a>
            <div style={{ marginTop: '1rem', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {selectedHack.tags.map(t => <span key={t} style={{ fontSize: '0.7rem', fontFamily: 'Helvetica Neue, sans-serif', color: '#9B9080', background: '#F1EDE6', padding: '2px 8px', borderRadius: '20px' }}>#{t}</span>)}
            </div>
          </div>
        )}

        {/* Cards grid */}
        {!selectedHack && (
          <div style={{ padding: '1rem 1.25rem 3rem' }}>
            {loading && (
              <div style={{ textAlign: 'center', padding: '3rem 0', color: '#9B9080', fontFamily: 'Helvetica Neue, sans-serif' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>🔍</div>
                Analyzing{imagePreview ? ' your photo' : ' your problem'}…
              </div>
            )}
            {!loading && display.length === 0 && (
              <p style={{ color: '#9B9080', fontFamily: 'Helvetica Neue, sans-serif', textAlign: 'center', padding: '2rem 0' }}>No hacks found. Try different keywords.</p>
            )}
            {!loading && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '12px' }}>
                {display.map(hack => (
                  <div key={hack.id} onClick={() => setSelectedHack(hack)} style={{ background: '#fff', border: '0.5px solid #E8E2D6', borderRadius: '12px', padding: '1.1rem 1.25rem', cursor: 'pointer' }}>
                    <span style={catBadgeStyle(hack.category)}>{hack.category}</span>
                    <p style={{ fontSize: '1rem', fontWeight: '700', margin: '0 0 6px', lineHeight: 1.3 }}>{hack.title}</p>
                    <p style={{ fontSize: '0.8rem', color: '#6B6355', margin: 0, lineHeight: 1.5, fontFamily: 'Helvetica Neue, sans-serif' }}>{hack.solution.slice(0, 75)}…</p>
                  </div>
                ))}
              </div>
            )}
            <p style={{ fontSize: '0.72rem', fontFamily: 'Helvetica Neue, sans-serif', color: '#C5BFB8', textAlign: 'center', marginTop: '1.5rem' }}>{display.length} hacks · updated daily</p>
          </div>
        )}
      </div>
    </>
  );
}
