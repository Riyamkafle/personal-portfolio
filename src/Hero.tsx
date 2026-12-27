import Intro from './Intro'

const facts = [
  ['Where I am', 'Kathmandu, Nepal'],
  ['Background', 'BCA, Tribhuvan University'],
  ['Now', 'Linking business and technical teams at Nimble Infosys'],
  ['Interests', 'Data, information systems and research'],
]

export default function Hero() {
  return (
    <div className="hero">
      <div className="wrap">
        <Intro />
        <div id="about" className="about">
          <div>
            <h2>About me</h2>
            <p>I’m Riyam, an IT graduate from Nepal. Every team has its own goals and pressures, so I start by listening.</p>
            <p>Your time and ideas matter to me. I work to understand what you need, explain things clearly and follow through, so people and technology move in the same direction.</p>
            <p>I don’t claim to know everything. I bring curiosity, care and a willingness to learn from the people around me.</p>
            <p>If you’re building something where clarity and teamwork matter, <a className="underline" href="#contact">I’d love to hear about it</a>.</p>
          </div>
          <dl>
            {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      </div>
    </div>
  )
}
