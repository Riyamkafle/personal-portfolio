import Intro from './Intro'

const facts = [
  ['Where I am', 'Kathmandu, Nepal'],
  ['Background', 'BCA, Tribhuvan University'],
  ['Now', 'Business and operations work at Nimble Infosys'],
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
            <p>I’m Riyam Kafle, an IT graduate from Nepal. My work sits where technology meets everyday business: understanding what people need, organizing information and turning data into something useful.</p>
            <p>Along the way I have worked with documentation, business operations, software teams and analytics projects. I enjoy asking why something happens, then looking for evidence.</p>
            <p>I want to keep learning, deepen my skills in analysis and research, and grow into work that helps organizations make better decisions.</p>
          </div>
          <dl>
            {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      </div>
    </div>
  )
}
