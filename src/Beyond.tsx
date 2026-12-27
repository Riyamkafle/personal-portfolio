const cards = [
  ['⚽', 'Squad player', 'You can always count me in for your futsal or football team.'],
  ['📣', 'Captain’s values', 'Clear communication and leadership matter to me, on and off the pitch.'],
  ['🎸', 'Now playing', 'Hard rock when I need energy, Irish music when I need calm.'],
  ['🤝', 'Best company', 'I love being around my teammates and colleagues.'],
  ['🌿', 'Recharge mode', 'I feel a deep connection with nature.'],
  ['🎬', 'Certified filmy', 'A pure Bollywood film fan.'],
]

export default function Beyond() {
  return (
    <section id="beyond" className="wrap sec">
      <h2>Off the clock</h2>
      <p className="mute mb-5">The player profile behind the professional one.</p>
      <ul className="beyond">
        {cards.map(([icon, title, text]) => (
          <li key={title}>
            <span aria-hidden="true">{icon}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
      <p className="cr7">If you’re also a Cristiano Ronaldo fan, cheers! <strong>Siuuu!</strong> 🐐</p>
    </section>
  )
}
