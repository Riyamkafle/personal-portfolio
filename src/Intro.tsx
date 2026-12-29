import Greet from './Greet'

export default function Intro() {
  return (
    <div className="rk-grid">
      <div>
        <h1><Greet />, I’m Riyam.</h1>
        <p className="lead">I turn business needs into working insight.</p>
        <p className="rk-lead">I’m a Business Development Officer in Kathmandu, working between clients, technical teams and data.</p>
        <div className="rk-buttons">
          <a className="btn solid" href="#projects">See my projects</a>
          <a className="btn" href="#contact">Contact me</a>
        </div>
      </div>
      <figure className="rk-stage">
        <div className="rk-arch" aria-hidden="true" />
        <div className="rk-back" aria-hidden="true" />
        <img className="rk-photo" width="800" height="1000" src="/photo.webp" fetchPriority="high" alt="Riyam Kafle" />
        <figcaption className="rk-name">Riyam Kafle</figcaption>
      </figure>
    </div>
  )
}
