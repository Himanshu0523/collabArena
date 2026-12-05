import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight, BrainCircuit, ChartNoAxesCombined, Code2,
  Gauge, Sparkles, Swords, Trophy, Users
} from 'lucide-react';

const features = [
  { icon: Swords, title: '1v1 Matchmaking', copy: 'Find a worthy opponent and solve the same problem in a live head-to-head session.', kind: 'match' },
  { icon: Trophy, title: 'Weekly Tournaments', copy: 'Compete through structured brackets and build a visible competitive record.', kind: 'bracket' },
  { icon: BrainCircuit, title: 'AI Socratic Coach', copy: 'Get guided hints and reasoning prompts without having the solution handed to you.', kind: 'coach' },
  { icon: ChartNoAxesCombined, title: 'Rich Insights', copy: 'Review submissions, problem-solving patterns, and performance after each session.', kind: 'insights' },
  { icon: Code2, title: '30+ Languages', copy: 'Practice in the language that fits your workflow, from C++ and Python to Rust and Go.', kind: 'languages' },
  { icon: Users, title: 'Guilds & Teams', copy: 'Build a crew, practice together, and bring a shared competitive identity to the arena.', kind: 'guild' },
];

const codeSamples = {
  'C++': [
    '#include <bits/stdc++.h>',
    'using namespace std;',
    'int maxSubArray(vector<int>& nums) {',
    '  int best = nums[0], current = nums[0];',
    '  for (int i = 1; i < nums.size(); ++i) {',
    '    current = max(nums[i], current + nums[i]);',
    '    best = max(best, current);',
    '  }',
    '  return best;',
    '}',
    'vector<int> nums = {-2, 1, -3, 4, -1, 2, 1};'
  ],
  Python: [
    'def max_sub_array(nums):',
    '    best = current = nums[0]',
    '    for value in nums[1:]:',
    '        current = max(value, current + value)',
    '        best = max(best, current)',
    '    return best',
    '',
    'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]'
  ],
  JavaScript: [
    'function maxSubArray(nums) {',
    '  let best = nums[0], current = nums[0];',
    '  for (const value of nums.slice(1)) {',
    '    current = Math.max(value, current + value);',
    '    best = Math.max(best, current);',
    '  }',
    '  return best;',
    '}',
    'const nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4];'
  ],
};

function Eyebrow({ children, tag }) {
  return <div className="cc-ref-eyebrow"><span>{children}</span>{tag && <span className="cc-ref-tag">{tag}</span>}</div>;
}

function SectionTitle({ eyebrow, tag, title, copy }) {
  return <header className="cc-ref-section-title">{(eyebrow || tag) && <Eyebrow tag={tag}>{eyebrow}</Eyebrow>}<h2>{title}</h2>{copy && <p>{copy}</p>}</header>;
}

function HeroPreview() {
  return (
    <div className="cc-ref-hero-visual">
      <div className="cc-ref-typing">◉ Typing Timeline</div>
      <div className="cc-ref-clash">
        <div className="cc-ref-clash-head"><div><span>LIVE MATCH INTERFACE</span><h3>1v1 Clash View</h3></div><span className="cc-ref-close">×</span></div>
        <div className="cc-ref-clash-grid">
          <div className="cc-ref-leader">
            <div className="cc-ref-mini-title">MATCH PROGRESS</div>
            {[{ name: 'You', rating: '1,842 ELO', progress: 84 }, { name: 'Opponent', rating: '1,816 ELO', progress: 52 }].map((player) => <div className="cc-ref-duel-player" key={player.name}><div><b>{player.name}</b><small>{player.rating}</small></div><span><i style={{ width: player.progress + '%' }} /></span><strong>{player.progress}%</strong></div>)}
            <div className="cc-ref-score"><span>You</span><span>Opponent</span><div className="cc-ref-score-numbers"><b>84%</b><b>52%</b></div><div className="cc-ref-bars">{[20, 34, 26, 50, 43, 62, 40, 75, 54, 82, 65, 94, 73, 60, 88, 70].map((v, i) => <i key={i} style={{ height: v + '%' }} />)}</div></div>
          </div>
          <div className="cc-ref-match-side"><div className="cc-ref-timer"><div>04:12</div><span>Matching Timer</span></div><div className="cc-ref-code"><b>Binary Search · JavaScript</b><code><i>function</i> search(nums, target) {'{'}<br/>&nbsp; <i>let</i> left = 0, right = nums.length - 1;<br/>&nbsp; <i>while</i> (left &lt;= right) {'{'}<br/>&nbsp;&nbsp; <i>const</i> mid = left + ((right - left) &gt;&gt; 1);<br/>&nbsp;&nbsp; <i>if</i> (nums[mid] === target) <i>return</i> mid;<br/>&nbsp;&nbsp; nums[mid] &lt; target ? left = mid + 1 : right = mid - 1;<br/>&nbsp; {'}'}<br/>&nbsp; <i>return</i> -1;<br/>{'}'}</code></div></div>
        </div>
        <div className="cc-ref-preview-note">Illustrative interface · Connect to enter a live match</div>
      </div>
      <div className="cc-ref-orbit-label">ARENA ENGINE / READY</div>
    </div>
  );
}

function CardArt({ kind }) {
  if (kind === 'match') return <div className="cc-art-match"><span>◉</span><div className="cc-art-spinner"/><small>Searching for lobby...</small></div>;
  if (kind === 'bracket') return <div className="cc-art-bracket"><Trophy/><div><i/><i/><i/></div><Trophy/></div>;
  if (kind === 'coach') return <div className="cc-art-coach"><span>✦</span><div className="cc-art-wave">∿∿∿∿∿</div><small>Hmm, what if you try...</small></div>;
  if (kind === 'insights') return <div className="cc-art-insights"><Gauge/><div className="cc-art-chart"><i/><i/><i/><i/><i/><i/><i/><i/></div></div>;
  if (kind === 'languages') return <div className="cc-art-languages">{['C++','Py','JS','Go','Ru','Ja','TS','C#'].map(x=><b key={x}>{x}</b>)}</div>;
  return <div className="cc-art-guild"><Users/><div><i/><i/><i/></div><small>Squad activity</small></div>;
}

function FeatureCard({ item, index }) {
  const Icon = item.icon;
  const gradientId = `cc-feature-gradient-${index}`;
  const violetId = `cc-feature-violet-${index}`;
  const path = 'M 22 1 L 299 1 L 299 146 L 278 167 L 1 167 L 1 22 Z';
  return (
    <article className={'cc-ref-feature cc-neon-feature ' + (item.kind === 'coach' ? 'is-violet' : '')}>
      <svg className="cc-neon-card-svg" viewBox="0 0 300 168" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#141a22" stopOpacity=".98" />
            <stop offset="100%" stopColor="#080b10" stopOpacity=".98" />
          </linearGradient>
          <linearGradient id={violetId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#231a4a" stopOpacity=".98" />
            <stop offset="100%" stopColor="#130f2b" stopOpacity=".98" />
          </linearGradient>
        </defs>
        <path d={path} className="cc-neon-card-bg" style={{ fill: `url(#${gradientId})` }} />
        <path d={path} className="cc-neon-card-border" />
        <path d="M 16 27 L 16 16 L 27 16" className="cc-neon-card-accent" />
        <path d="M 273 152 L 284 152 L 284 141" className="cc-neon-card-accent" />
        <path d={path} className="cc-neon-card-runner" />
        {index === 5 && <path d="M 270 119 L 275 130 L 286 135 L 275 140 L 270 151 L 265 140 L 254 135 L 265 130 Z" className="cc-neon-card-star" />}
      </svg>
      <div className="cc-ref-feature-content">
        <div className="cc-ref-feature-top">
          <span className="cc-ref-feature-icon"><Icon size={18}/></span>
          <span className="cc-ref-feature-index">0{index + 1} / 06</span>
        </div>
        <CardArt kind={item.kind}/>
        <h3>{item.title}</h3>
        <p>{item.copy}</p>
      </div>
    </article>
  );
}

function LiveMatchCard() {
  return <article className="cc-ref-live-card">
    <div className="cc-ref-live-title">Live Matchmaking Dashboard <span>●</span></div>
    <div className="cc-ref-live-player"><b>HS</b><span><strong>Your profile</strong><small>Ready to compete</small></span><em>—</em></div>
    <div className="cc-ref-live-player"><b>VS</b><span><strong>Opponent slot</strong><small>Waiting for match</small></span><em>—</em></div>
    <div className="cc-ref-versus"><span>YOUR SESSION</span><span>VS</span><span>RIVAL</span></div>
    <div className="cc-ref-duel-chart"><div/><div/></div>
    <div className="cc-ref-live-foot"><span>Queue preview</span><span>Not live data</span></div>
  </article>;
}

function ChallengeCard() {
  const [language, setLanguage] = useState('C++');
  return <article className="cc-ref-challenge">
    <div className="cc-ref-challenge-head"><div><h3>Maximum Subarray</h3><p>Kadane’s algorithm · O(n)</p></div><span>MED</span></div>
    <div className="cc-ref-language-tabs">{Object.keys(codeSamples).map(lang => <button type="button" key={lang} onClick={() => setLanguage(lang)} className={language === lang ? 'active' : ''}>{lang}</button>)}</div>
    <div className="cc-ref-code-window">{codeSamples[language].map((line, i) => <div key={line}><b>{String(i + 1).padStart(2, '0')}</b><code>{line}</code></div>)}</div>
    <Link to="/problems" className="cc-ref-accept">Explore Challenge <ArrowUpRight size={14}/></Link>
  </article>;
}

function PulseCard() {
  const items = ['Choose a challenge and enter matchmaking.', 'Review your solution and test cases.', 'Track your progress from your profile.', 'Ask the coach for a reasoning hint.'];
  return <article className="cc-ref-pulse"><div className="cc-ref-pulse-head">Pulse Feed <span>WORKFLOW</span></div>{items.map((item, i) => <div className="cc-ref-pulse-item" key={item}><time>0{i + 1} / STEP</time><span>{item}</span></div>)}<div className="cc-ref-pulse-status">Activity preview <b>READY</b></div></article>;
}

function OnboardingDiagram() {
  return <div className="cc-ref-onboarding">
    <svg className="cc-ref-circuit" viewBox="0 0 1100 300" preserveAspectRatio="none" aria-hidden="true"><path d="M0 214 H110 L145 178 H285 L325 140 H420 M420 140 H540 V80 H700 L740 115 H930 V170 H1100 M0 250 H170 V270 H330 M610 245 H760 V215 H900 L940 180 H1100" /><path d="M145 178 V110 H255 M540 80 V28 H680 M760 215 V265 H870" /></svg>
    <div className="cc-ref-step"><b>01</b><h3>Create Profile</h3><p>Build your developer identity.</p></div>
    <div className="cc-ref-step"><b>02</b><h3>Matchmake</h3><p>Find a worthy opponent.</p></div>
    <div className="cc-ref-step"><b>03</b><h3>Clash</h3><p>Connect, solve, and improve.</p></div>
    <div className="cc-ref-queue"><span>CONNECTING TO ARENA...</span><b>IN QUEUE</b><i/><i/></div>
    <div className="cc-ref-match-chip"><span>◉</span><b>Match</b><span>VS</span><b>Clash</b></div>
  </div>;
}

function DeveloperShowcase() {
  return <div className="cc-ref-developer-showcase">
    <article className="cc-ref-developer-main">
      <div className="cc-ref-dev-avatar"><Code2 size={30}/></div>
      <div className="cc-ref-dev-copy">
        <span>YOUR DEVELOPER SPACE</span>
        <h3>Make your progress visible.</h3>
        <p>Build a profile around the problems you solve, the skills you sharpen, and the sessions you complete.</p>
        <div className="cc-ref-dev-tags"><i>React</i><i>C++</i><i>Problem Solving</i></div>
      </div>
    </article>
    <div className="cc-ref-proof-grid" aria-label="CodeArena platform capabilities">
      <article className="cc-ref-proof-card"><span>01 / COMPETE</span><strong>Live 1v1 arena</strong><p>Face one opponent on the same coding challenge.</p></article>
      <article className="cc-ref-proof-card"><span>02 / LEARN</span><strong>Socratic guidance</strong><p>Progressive reasoning hints that keep the solution yours.</p></article>
      <article className="cc-ref-proof-card"><span>03 / BUILD</span><strong>30+ languages</strong><p>Practice in the language that fits your workflow.</p></article>
    </div>
  </div>;
}

function SocraticHintDemo() {
  const hints = [
    'What information would you keep as you scan the array from left to right?',
    'Can the best subarray ending here be described using the previous position?',
    'When is extending the current range worse than starting a new one?'
  ];
  const [hintIndex, setHintIndex] = useState(0);
  const isLastHint = hintIndex === hints.length - 1;

  return <aside className="cc-ref-coach-preview" aria-label="Interactive Socratic AI hint preview">
    <div className="cc-ref-coach-preview-head"><span><Sparkles size={15}/> SOCRATIC COACH / LIVE PREVIEW</span><b>NO SPOILERS</b></div>
    <div className="cc-ref-coach-prompt"><span>YOU’RE WORKING ON</span><strong>Maximum Subarray</strong></div>
    <p className="cc-ref-coach-hint" aria-live="polite">“{hints[hintIndex]}”</p>
    <div className="cc-ref-coach-preview-foot"><span>Hint {hintIndex + 1} of {hints.length}</span><button type="button" onClick={() => setHintIndex(isLastHint ? 0 : hintIndex + 1)}>{isLastHint ? 'Restart hint path' : 'Ask for another hint'} <ArrowUpRight size={13}/></button></div>
  </aside>;
}

export default function HomePage() {
  return <main className="cc-reference-home">
    <div className="cc-tech-scene" aria-hidden="true">
      <div className="cc-tech-base" />
      <div className="cc-tech-glow cc-tech-glow-top" />
      <div className="cc-tech-glow cc-tech-glow-bottom" />
      <div className="cc-tech-glow cc-tech-glow-right" />
      <div className="cc-tech-beams">
        <i className="cc-tech-beam cc-tech-beam-one" />
        <i className="cc-tech-beam cc-tech-beam-two" />
        <i className="cc-tech-beam cc-tech-beam-three" />
        <i className="cc-tech-beam cc-tech-beam-four" />
      </div>
      <div className="cc-tech-grid" />
      <svg className="cc-tech-traces" viewBox="0 0 600 1000" preserveAspectRatio="none">
        <g className="cc-trace-group">
          <path d="M600 82H520L492 110H448V158L420 186H382" />
          <path d="M600 220H548L526 242V286H488L462 312" />
          <path d="M0 310H42L68 284H104V244L132 216H168" />
          <path d="M0 392H62L90 420V466H132L154 488" />
          <path d="M0 760H64L92 732V690H136L162 664H202" />
          <path d="M600 690H548L520 718V760H480L454 786H418" />
          <path d="M600 862H540L512 834H468V800L440 772H408" />
          <path d="M0 890H48L76 862V824H116L142 798" />
          <path d="M486 0V54L462 78H430V112" />
          <path d="M92 1000V942L118 916H156V884" />
        </g>
        <g className="cc-trace-nodes">
          <circle cx="382" cy="186" r="2.2"/><circle cx="462" cy="312" r="2"/>
          <circle cx="168" cy="216" r="2.2"/><circle cx="154" cy="488" r="2"/>
          <circle cx="202" cy="664" r="2.2"/><circle cx="418" cy="786" r="2"/>
          <circle cx="408" cy="772" r="2"/><circle cx="142" cy="798" r="2"/>
          <circle cx="430" cy="112" r="2"/><circle cx="156" cy="884" r="2"/>
        </g>
      </svg>
    </div>
    <section className="cc-ref-hero"><div className="cc-ref-hero-grid"/><div className="cc-ref-hero-inner">
      <div className="cc-ref-hero-copy"><Eyebrow>THE COMPETITIVE CODING ARENA</Eyebrow><h1>Think faster.<br/>Code sharper.<br/><span>Compete beyond.</span></h1><p>The real-time multiplayer coding arena where developers clash, iterate with Socratic AI, and prove their skills.</p><div className="cc-ref-hero-actions"><Link to="/register" className="cc-ref-primary">Enter Arena <ArrowUpRight size={15}/></Link><Link to="/playground" className="cc-ref-secondary">Launch Sandbox</Link></div></div>
      <HeroPreview/>
    </div></section>

    <section className="cc-ref-section cc-ref-feature-section"><div className="cc-ref-container"><SectionTitle eyebrow="CORE CAPABILITIES" title="Everything to level up" copy="Six focused tools for live competition, deliberate practice, and developer growth."/><div className="cc-ref-feature-grid">{features.map((item, i) => <FeatureCard key={item.title} item={item} index={i}/>)}</div><SocraticHintDemo/></div></section>

    <section className="cc-ref-section cc-ref-live-section"><div className="cc-ref-container"><SectionTitle tag="● LIVE" title="What's happening right now"/><div className="cc-ref-live-grid"><LiveMatchCard/><ChallengeCard/><PulseCard/></div></div></section>

    <section className="cc-ref-section cc-ref-steps-section"><div className="cc-ref-container"><SectionTitle title={<>Up and running<br/>in 60 seconds</>} copy="Steps to enter the arena, connect, and start competing."/><OnboardingDiagram/></div></section>

    <section className="cc-ref-section"><div className="cc-ref-container"><SectionTitle title="Built for Visible Progress" copy="Turn completed sessions, problem-solving patterns, and skills into a developer profile that reflects your work."/><DeveloperShowcase/></div></section>

    <section className="cc-ref-cta-wrap"><div className="cc-ref-container"><div className="cc-ref-cta"><div><span>JOIN THE ARENA</span><h2>Ready to enter the arena?</h2></div><div className="cc-ref-cta-action"><div><b>BUILD</b><small>your next streak</small></div><Link to="/register" className="cc-ref-primary">Enter Arena <ArrowUpRight size={15}/></Link></div></div></div></section>
  </main>;
}
