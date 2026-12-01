import React, { useState, useEffect } from 'react'

// 404 QUIZ — page not found, but questions found.
// Format: [question, CORRECT answer, wrong1, wrong2, wrong3]  (options are shuffled at runtime)
const QUESTIONS = [
  // ---------- ABSURD / FUNNY (logic not required) ----------
  ["Why did the chicken cross the road?", "To get to the 404 page", "Free Wi-Fi", "It was lost", "Chicken business"],
  ["If a tree falls in a forest and nobody hears it, who pays for the Wi-Fi?", "Your dad", "The tree", "The forest", "Nobody, it's free"],
  ["What do you call a sleeping bull?", "A bulldozer", "A cow-ch potato", "Tired beef", "Moo-ve over"],
  ["Why is 6 afraid of 7?", "Because 7 8 9", "7 is taller", "It owes 7 money", "Math is scary"],
  ["What did the zero say to the eight?", "Nice belt!", "You look round", "Get a life", "Divide by me"],
  ["What is a ghost's favourite data type?", "Boo-lean", "String of sheets", "Float", "Array of spirits"],
  ["How does a penguin build its house?", "Igloos it together", "With Docker", "It rents", "Ice cream cement"],
  ["Why don't eggs tell jokes?", "They'd crack each other up", "They're too boiled", "No audience", "Shell shock"],
  ["What do you call a bear with no teeth?", "A gummy bear", "Sad bear", "Dentist bear", "Yogi"],
  ["What do you call a fish wearing a bowtie?", "Sofishticated", "Fancy tuna", "Sir Fish", "Wet gentleman"],
  ["Why did the computer go to the doctor?", "It had a virus", "Too many tabs", "Low battery of love", "It got cooked"],
  ["Why was the math book sad?", "It had too many problems", "Nobody opened it", "Pi ran away", "Zero friends"],
  ["What is a skeleton's favourite instrument?", "The trom-bone", "Spine-o", "Rib-guitar", "Skull-drums"],
  ["Why did the bicycle fall over?", "It was two-tired", "Gravity hates it", "Nobody used the kickstand", "Monday"],
  ["What do you call a lazy kangaroo?", "A pouch potato", "Couch-aroo", "Hop-less", "Sloth Jr."],
  ["What do you call a dinosaur that crashes cars?", "Tyrannosaurus Wrecks", "Dino-Uber", "Brontosaurus Boom", "Jurassic Parking"],
  ["Why did the tomato blush?", "It saw the salad dressing", "Sunburn", "Spicy gossip", "Ketchup was staring"],
  ["What did one wall say to the other?", "Meet you at the corner", "I'm bored", "You're supporting me?", "Paint me!"],
  ["Why can't you trust stairs?", "They're always up to something", "They have levels", "They lead nowhere", "Step-parents"],
  ["What do you call a pile of cats?", "A meow-ntain", "A fur-nace", "Purr-amid", "Chaos"],
  ["What do you get if you cross a snowman and a vampire?", "Frostbite", "Ice Count", "Chilly Dracula", "Cold brew"],
  ["Why did the coffee file a police report?", "It got mugged", "Too much steam", "Stolen sugar", "It was espresso-ed"],
  ["What's brown, sticky, and found on the trail to Annapurna?", "A stick", "Your sandals", "A buffalo", "Yak butter"],
  ["What did the Wi-Fi say to the laptop?", "I feel a connection", "Go away", "Pay up", "Reboot me"],
  ["What is the loudest animal in Pokhara at 3AM?", "The rooster", "A tourist", "Paragliding bird", "Temple bell"],
  ["How many Nepalis does it take to change a bulb?", "None, load-shedding did it", "One, plus 40 advisors", "Three and a chai", "The bulb changes you"],
  ["What does a developer say at a wedding?", "It works on my machine", "I do (undefined)", "Merge conflict!", "Is there Wi-Fi?"],
  ["What is a programmer's favourite season?", "Spring (Boot)", "Fall (back)", "Summer of code", "Winter is deprecated"],
  ["Why do Java developers wear glasses?", "Because they don't C#", "Fashion", "Screen glare", "Null vision"],
  ["How many programmers does it take to change a light bulb?", "None, it's a hardware problem", "One, but 12 meetings", "Seven and a framework", "The bulb is deprecated"],
  ["What do you call 8 hobbits?", "A hobbyte", "Frodo army", "Shire squad", "Byte-sized"],
  ["What do you call a fake stone in Ireland?", "A sham-rock", "Fake-rock", "Blarney", "Pebble Lie"],
  ["What did the janitor say when he jumped out of the closet?", "Supplies!", "Boo-m", "Clean up!", "Surprise broom"],
  ["Why did the golfer bring two pairs of pants?", "In case he got a hole in one", "Style", "It was cold", "Sponsorship"],
  ["What do you call a sleeping dinosaur?", "A dino-snore", "Rex-ted", "Fossil nap", "Lazy-saurus"],
  ["What's orange and sounds like a parrot?", "A carrot", "A pumpkin", "Fanta bird", "Orange parrot"],
  ["What do you call a boomerang that won't come back?", "A stick", "Quitter", "Boom", "Australia's problem"],
  ["Why don't scientists trust atoms?", "They make up everything", "Too small", "They split easily", "Bad Wi-Fi"],
  ["Why did the scarecrow become a developer?", "He was outstanding in his stack", "Free hay", "Crows hired him", "Field work"],
  ["What's a cow's favourite subject?", "Moo-sic", "Cow-culus", "Grass-tory", "Milk-ology"],
  ["What do you call a cow with no legs?", "Ground beef", "Mattress", "Rolling steak", "Lazy cow"],
  ["Why do cows wear bells?", "Because their horns don't work", "Fashion", "Alarm clock", "Tourist ring"],
  ["What do you call a monkey in a minefield?", "A baboom", "Banana split", "Lucky", "Ex-monkey"],
  ["What did the left eye say to the right eye?", "Between us, something smells", "Look at me", "Blink twice", "You're blind"],
  ["Why did the phone wear glasses?", "It lost all its contacts", "Low brightness", "Bad screen", "Fashion week"],
  ["Why did the cookie go to the doctor?", "It felt crummy", "Too sweet", "Chips were low", "Overbaked"],
  ["What is a vampire's favourite fruit?", "A blood orange", "Neck-tarine", "Bat-nana", "Fang-o"],
  ["What do you call a dog magician?", "A labracadabrador", "Hound-ini", "Pup-pet", "Woof wizard"],
  ["Why can't a nose be 12 inches long?", "Because then it'd be a foot", "Doctors forbid", "Too much sneezing", "Gravity"],
  ["What do you call cheese made backwards?", "Edam", "Esehc", "Brie lie", "Reverse paneer"],
  ["What did the ocean say to the beach?", "Nothing, it just waved", "Sea you", "Salty", "Tide up"],
  ["What do you call a fish with no eyes?", "A fsh", "Blind date", "Fish-ion", "Sushi"],
  ["What's the best thing about Switzerland?", "The flag is a big plus", "Chocolate", "Neutrality", "Cheese holes"],
  ["Why did the music teacher need a ladder?", "To reach the high notes", "Piano too tall", "Stage fright", "Concert in a tree"],
  ["What is a pirate's favourite letter?", "The C (the seas)", "R", "P", "Z"],
  ["What do you call a belt made of watches?", "A waist of time", "Time bandit", "Tick-strap", "Tardy trousers"],
  ["Why did the banana go to the doctor?", "It wasn't peeling well", "Low potassium", "Monkey issues", "Yellow fever"],
  ["What do you call a factory that makes okay products?", "A satisfactory", "Meh-nufacturer", "Fine-ery", "Factory (404)"],
  ["What do you call someone with no body and no nose?", "Nobody knows", "Ghost", "Mime", "Phantom"],
  ["I'm reading a book about anti-gravity. How is it?", "Impossible to put down", "Heavy", "Floaty", "Light reading"],
  ["What did the grape do when it got stepped on?", "Let out a little wine", "Cried juice", "Called a lawyer", "Raisin concern"],
  ["Why don't skeletons fight each other?", "They don't have the guts", "No muscles", "Peace treaty", "They're bone-dry"],
  ["What do you call a bee that can't make up its mind?", "A maybe", "Hum-bug", "Drone", "Wasp-ering"],
  ["What did the buffalo say to his son at the bus stop?", "Bison", "Good luck", "Mooove", "Buff-ering"],
  ["What's a ninja's favourite type of shoes?", "Sneakers", "Stealth crocs", "Silent flip-flops", "Kunai boots"],
  ["Why did the student eat his homework?", "Teacher said it was a piece of cake", "Exam hunger", "No dog available", "Extra fibre"],
  ["What is the first thing you do when Wi-Fi goes down?", "Stare at the router like it owes you money", "Call it by name", "Pray", "Go outside (eww)"],
  ["What's a cat's favourite colour?", "Purr-ple", "Meow-ve", "Fur-ange", "Whisker white"],
  ["What do you call a very small valentine?", "A valen-tiny", "Mini-love", "Tiny crush", "Heart-lette"],
  ["Why did the cow become an astronaut?", "To see the Milky Way", "Moon grass", "Cow-smic", "Free space"],
  ["What is a sleepy student's favourite subject?", "Nap-ematics", "Snooze-ics", "Bed-ology", "Pillow-sophy"],
  ["How do you catch a squirrel?", "Climb a tree and act like a nut", "Chase it", "Use Wi-Fi", "Ask nicely"],
  ["How do you make a tissue dance?", "Put a little boogie in it", "Sneeze rhythm", "Cry beats", "Soft shoe"],
  ["What do you call a nervous witch?", "A twitch", "Hexed", "Broom-shaky", "Cauldron-anxious"],
  ["What do elves learn in school?", "The elf-abet", "Hat-ology", "Candy math", "Toy history"],
  ["What did the big flower say to the little flower?", "Hey, bud!", "Grow up", "Petal pusher", "Stem off"],
  ["What do you call a mummy that eats crackers?", "Crumby", "Wrapped snack", "Biscuit pharaoh", "Tomb-snacker"],
  ["Where do cows go for fun?", "The moo-vies", "Disco-farm", "Hay-land", "Pokhara"],
  ["Where does a ghost go on Friday night?", "Boo-ling alley", "Cemetery club", "Netflix", "The attic"],

  // ---------- NEPAL / LIFE / DEV ABSURDITY ----------
  ["What is the national sport of Kathmandu traffic?", "Honking", "Chess", "Football", "Silent meditation"],
  ["How long is '5 minutes' in Nepali time?", "About 45 minutes", "Exactly 5 minutes", "Never", "Time freezes"],
  ["What is the most powerful force in the universe?", "A mom holding a slipper", "Gravity", "Black hole", "Wi-Fi"],
  ["Why is a momo round?", "So it rolls into your heart", "Physics", "Chef's mood", "Legal reasons"],
  ["What is a developer's love language?", "LGTM (Looks Good To Me)", "Gifts", "Quality time", "Hugs"],
  ["What is the sound of a 404 page?", "Silence... and sadness", "Boom", "Moo", "Dial-up"],
  ["How does a developer say sorry?", "Rollback and pretend nothing happened", "Flowers", "A commit message", "Cries in Slack"],
  ["What is a developer's favourite exercise?", "Jumping to conclusions", "Pushing to main", "Squats", "Walking"],
  ["Why do programmers hate nature?", "Too many bugs", "No Wi-Fi", "Sunburn", "No outlets"],
  ["What do you call a programmer from Finland?", "Nerdic", "Finn-ished", "Sauna dev", "Santa"],
  ["What did the HTML say to the CSS?", "You make me look good", "Style over substance", "Stop copying me", "I'm div-orced"],
  ["What did the router say when it was unplugged?", "Why am I always the one to blame?", "Reboot me", "404", "Pay the bill"],
  ["What is a hacker's favourite drink?", "Java", "Cyber-cola", "Root beer", "Hack-ade"],
  ["How do you comfort a JavaScript bug?", "You console it", "Give it null", "Try/catch hug", "Debug-hug"],
  ["Why was the JavaScript developer sad?", "He didn't Node how to Express himself", "No semicolons", "Callback hell", "NaN"],
  ["Why did the React component feel lonely?", "It had no props", "No state", "Parent ignored it", "Key missing"],
  ["Why did the developer quit his job?", "He didn't get arrays", "No raise", "Bad coffee", "Dark mode was off"],
  ["Why do Python programmers have low self-esteem?", "They're always comparing self to others", "Snakes", "Indentation", "No semicolons"],
  ["What's the object-oriented way to become wealthy?", "Inheritance", "Encapsulation", "Polymorphism", "Bitcoin"],
  ["Why did the quiz app cross the road?", "To escape the 404", "Wi-Fi", "Exam stress", "It was random"],
]

const ROUND = 10
const TIME = 15

const GOOD = [
  'Correct! Your brain is loading... successfully.',
  'Big brain energy. Someone call NASA.',
  'Boom! Even the 404 is impressed.',
  "Right! Don't let it get to your head.",
  'Nailed it. Suspiciously good.',
  'Correct! Did you cheat? (Respect.)',
]
const BAD = [
  'Wrong. The page is not the only thing lost here.',
  'Nope. Confidence: 100%. Accuracy: 0%.',
  'Incorrect. Have you tried Googling it?',
  'Ouch. That answer gave the server a headache.',
  'Wrong! But hey, you looked cool doing it.',
  'Error 404: Correct answer not found in your head.',
]
const LATE = [
  "Time's up! Were you buffering?",
  'Too slow. A snail filed a complaint.',
  'You timed out. Like a Nepali government website.',
]

const RANKS = [
  [10, '👑 Quiz God', 'Go touch some grass. Seriously.'],
  [8, '🧠 Big Brain', 'Almost suspicious. Almost.'],
  [6, '🙂 Decent Human', 'Respectable. Your mom is proud.'],
  [4, '🥔 Average Potato', 'Edible, but needs seasoning.'],
  [2, '🦆 Confused Duck', 'Quack? Quack quack?'],
  [0, '💀 404 Brain Not Found', 'Please restart your head.'],
]

const rand = (arr) => arr[Math.floor(Math.random() * arr.length)]
const shuffle = (arr) => {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
const buildDeck = () =>
  shuffle(QUESTIONS)
    .slice(0, ROUND)
    .map(([q, answer, ...wrong]) => ({ q, answer, opts: shuffle([answer, ...wrong]) }))

const NotFound = () => {
  const [phase, setPhase] = useState('idle') // idle | playing | done
  const [deck, setDeck] = useState([])
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState(null)
  const [timeLeft, setTimeLeft] = useState(TIME)
  const [points, setPoints] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [streak, setStreak] = useState(0)
  const [reaction, setReaction] = useState('')
  const [best, setBest] = useState(() => {
    try {
      return Number(localStorage.getItem('nf-quiz-best')) || 0
    } catch {
      return 0
    }
  })

  const start = () => {
    setDeck(buildDeck())
    setI(0)
    setPicked(null)
    setTimeLeft(TIME)
    setPoints(0)
    setCorrect(0)
    setStreak(0)
    setReaction('')
    setPhase('playing')
  }

  const answer = (opt) => {
    if (picked !== null) return
    setPicked(opt)
    if (opt === deck[i].answer) {
      setPoints((p) => p + 100 + timeLeft * 10 + streak * 20)
      setCorrect((c) => c + 1)
      setStreak((s) => s + 1)
      setReaction(rand(GOOD))
    } else {
      setStreak(0)
      setReaction(rand(BAD))
    }
  }

  const next = () => {
    if (i + 1 >= deck.length) {
      setPhase('done')
      return
    }
    setI(i + 1)
    setPicked(null)
    setTimeLeft(TIME)
    setReaction('')
  }

  // countdown
  useEffect(() => {
    if (phase !== 'playing' || picked !== null) return
    const id = setInterval(() => setTimeLeft((t) => Math.max(0, t - 1)), 1000)
    return () => clearInterval(id)
  }, [phase, i, picked])

  // timeout
  useEffect(() => {
    if (phase === 'playing' && picked === null && timeLeft === 0) {
      setPicked('__timeout')
      setStreak(0)
      setReaction(rand(LATE))
    }
  }, [timeLeft, phase, picked])

  // save best score
  useEffect(() => {
    if (phase === 'done' && points > best) {
      setBest(points)
      try {
        localStorage.setItem('nf-quiz-best', String(points))
      } catch {}
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase])

  const q = deck[i]
  const rank = RANKS.find(([min]) => correct >= min)

  return (
    <div className="nf-wrap">
      <style>{css}</style>

      <h1 className="nf-title">404</h1>
      <p className="nf-sub">Page not found. But since you're here... quiz time! 🎤</p>

      {phase === 'idle' && (
        <div className="nf-card">
          <div className="nf-big">🧠❓</div>
          <p>
            {ROUND} random questions from a pool of {QUESTIONS.length}. {TIME} seconds each.
            <br />
            Faster answers and streaks = more points. Wrong answers = public shame. Logic not required.
          </p>
          <p className="nf-best">🏅 Best score: {best}</p>
          <button className="nf-btn" onClick={start}>
            Let's Go!
          </button>
        </div>
      )}

      {phase === 'playing' && q && (
        <div className="nf-card">
          <div className="nf-hud">
            <span>
              Q {i + 1}/{ROUND}
            </span>
            <span>⭐ {points}</span>
            <span>🔥 {streak}</span>
            <span className={timeLeft <= 5 && picked === null ? 'nf-danger' : ''}>⏱ {timeLeft}s</span>
          </div>
          <div className="nf-bar">
            <div className="nf-fill" style={{ width: `${(timeLeft / TIME) * 100}%` }} />
          </div>

          <h2 className="nf-q">{q.q}</h2>

          <div className="nf-opts">
            {q.opts.map((o) => {
              let cls = 'nf-opt'
              if (picked !== null) {
                if (o === q.answer) cls += ' nf-right'
                else if (o === picked) cls += ' nf-wrong'
                else cls += ' nf-dim'
              }
              return (
                <button key={o} className={cls} onClick={() => answer(o)} disabled={picked !== null}>
                  {o}
                </button>
              )
            })}
          </div>

          {picked !== null && (
            <div className="nf-react">
              <p>{reaction}</p>
              {picked !== q.answer && <small>Right answer: {q.answer}</small>}
              <button className="nf-btn" onClick={next}>
                {i + 1 >= deck.length ? 'See Results' : 'Next →'}
              </button>
            </div>
          )}
        </div>
      )}

      {phase === 'done' && (
        <div className="nf-card">
          <div className="nf-big">{rank[1].split(' ')[0]}</div>
          <h2 className="nf-q">{rank[1].split(' ').slice(1).join(' ')}</h2>
          <p>{rank[2]}</p>
          <p className="nf-best">
            ✅ {correct}/{ROUND} correct · ⭐ {points} pts
            {points >= best && points > 0 ? ' · 🎉 New best!' : ` · 🏅 Best: ${best}`}
          </p>
          <button className="nf-btn" onClick={start}>
            Play Again (new random questions)
          </button>
        </div>
      )}

      <a className="nf-home" href="/">
        ← Give up &amp; go home
      </a>
    </div>
  )
}

const css = `
.nf-wrap{min-height:100vh;display:flex;flex-direction:column;align-items:center;padding:24px 14px;background:linear-gradient(135deg,#1e1b4b,#312e81 50%,#4c1d95);color:#fff;font-family:system-ui,sans-serif;text-align:center}
.nf-title{font-size:clamp(60px,13vw,110px);margin:0;font-weight:900;letter-spacing:4px;background:linear-gradient(90deg,#fbbf24,#f472b6,#60a5fa);-webkit-background-clip:text;background-clip:text;color:transparent}
.nf-sub{margin:4px 0 16px;font-size:17px;color:#e0e7ff}
.nf-card{width:min(94vw,620px);background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:20px;padding:22px;backdrop-filter:blur(6px)}
.nf-big{font-size:56px;margin-bottom:6px}
.nf-hud{display:flex;justify-content:space-between;font-weight:700;margin-bottom:8px}
.nf-danger{color:#f87171;animation:nf-pulse .5s infinite alternate}
.nf-bar{height:8px;background:rgba(255,255,255,.2);border-radius:99px;overflow:hidden;margin-bottom:14px}
.nf-fill{height:100%;background:linear-gradient(90deg,#34d399,#fbbf24,#f87171);transition:width 1s linear}
.nf-q{font-size:22px;margin:8px 0 16px}
.nf-opts{display:grid;gap:10px}
.nf-opt{padding:12px 14px;font-size:16px;font-weight:600;color:#fff;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.25);border-radius:12px;cursor:pointer;transition:transform .12s,background .12s}
.nf-opt:hover:enabled{transform:scale(1.03);background:rgba(255,255,255,.22)}
.nf-right{background:#059669!important;border-color:#34d399!important;animation:nf-hop .4s}
.nf-wrong{background:#b91c1c!important;border-color:#f87171!important;animation:nf-shake .4s}
.nf-dim{opacity:.45}
.nf-react{margin-top:14px;display:flex;flex-direction:column;gap:8px;align-items:center}
.nf-react p{margin:0;font-weight:700;color:#fde68a;font-size:17px}
.nf-react small{color:#c7d2fe}
.nf-best{color:#fde68a;font-weight:700}
.nf-btn{padding:11px 28px;font-size:17px;font-weight:800;border:none;border-radius:999px;cursor:pointer;color:#1e1b4b;background:linear-gradient(90deg,#fbbf24,#f472b6);box-shadow:0 6px 18px rgba(0,0,0,.35);transition:transform .15s}
.nf-btn:hover{transform:scale(1.07) rotate(-2deg)}
.nf-home{margin-top:18px;color:#c7d2fe;text-decoration:none}
.nf-home:hover{text-decoration:underline}
@keyframes nf-pulse{to{transform:scale(1.25)}}
@keyframes nf-shake{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
@keyframes nf-hop{50%{transform:translateY(-8px) scale(1.04)}}
`

export default NotFound