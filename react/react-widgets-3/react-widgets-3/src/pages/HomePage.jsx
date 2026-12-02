import { Link } from "react-router-dom";

const WIDGET_CARDS = [
  {
    to: "/font-size",
    title: "Font Size Widget",
    description:
      "Scale global page typography up or down with persistent A- and A+ buttons.",
  },
  {
    to: "/text-align",
    title: "Text Alignment Widget",
    description: "Switch content alignment between left, center, and right.",
  },
  {
    to: "/rgb-slider",
    title: "RGB Color Slider",
    description:
      "Mix red, green, and blue channels with a live swatch, HEX, and RGB preview.",
  },
  {
    to: "/clock",
    title: "Live Class Clock",
    description:
      "View a ticking per-second clock and mount or unmount its lifecycle timer.",
  },
  {
    to: "/color-name",
    title: "Color Name Preview",
    description:
      "Type any valid CSS color name to dynamically style the rendered text.",
  },
  {
    to: "/greeting-toggle",
    title: "Greeting Toggle",
    description: "Toggle between different greeting messages with a click.",
  },
  {
    to: "/show-hide",
    title: "Show / Hide Widget",
    description: "Toggle the visibility of content on and off.",
  },
  {
    to: "/counter",
    title: "Counter Widget",
    description: "Increment, decrement, and track a numeric counter.",
  },
];

export default function HomePage() {
  return (
    <section className="home-page">
      <h1>Welcome to My Widget App</h1>
      <p>
        Select a widget from the navigation bar above or choose a card below to
        open it:
      </p>

      <div className="home-page__grid">
        {WIDGET_CARDS.map((card) => (
          <Link key={card.to} to={card.to} className="home-page__card">
            <h2>{card.title}</h2>
            <p>{card.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
