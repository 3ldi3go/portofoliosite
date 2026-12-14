const REFERENCES = [
  {
    href: 'https://github.com/3eldi3go',
    img: '/img/github.png',
    alt: 'GitHub Profile',
  },
  {
    href: 'https://www.linkedin.com/in/diego-van-hagen-594b29432/',
    img: '/img/linkedin.png',
    alt: 'LinkedIn Profile',
  },
];

export default function ReferenceLinks() {
  return (
    <nav className="references">
      {REFERENCES.map((ref) => (
  <a
    key={ref.href}
    href={ref.href}
    target="_blank"
    rel="noopener noreferrer"
  >
    <img src={ref.img} alt={ref.alt} />
  </a>
))}
    </nav>
  );
}
