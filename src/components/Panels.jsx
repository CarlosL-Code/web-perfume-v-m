import { Drift, Petal, Photo, Reveal } from './Motion.jsx';

const panels = [
  { photo: 'ella', over: 'Fragancias', title: 'Para ella', audience: 'Mujer', distance: 20 },
  { photo: 'el', over: 'Fragancias', title: 'Para él', audience: 'Hombre', distance: 75 },
];

export default function Panels({ onChoose }) {
  return (
    <section className="panels">
      {panels.map(({ photo, over, title, audience, distance }) => (
        <Drift key={photo} distance={distance} className={`panel ${photo}`}>
          <Photo src={`/fotos/${photo}.jpg`} />
          <Reveal className="panel-text" delay={0.35}>
            <p className="over">{over}</p>
            <h2>{title}</h2>
            <a className="button outline" href="#perfumes" onClick={() => onChoose(audience)}>
              Ver perfumes
            </a>
          </Reveal>
        </Drift>
      ))}
      <Petal className="petal-left" />
    </section>
  );
}
