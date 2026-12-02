import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import FontSizeWidget from "./components/FontSizeWidget";
import TextAlignWidget from "./components/TextAlignWidget";
import RgbSliderWidget from "./components/RgbSliderWidget";
import ClockWidget from "./components/ClockWidget";
import ColorNameWidget from "./components/ColorNameWidget";
import GreetingToggle from "./components/GreetingToggle/GreetingToggle.jsx";
import ShowHideWidget from "./components/ShowHideWidget/ShowHideWidget.jsx";
import CounterWidget from "./components/CounterWidget/CounterWidget.jsx";
import { useTextAlign } from "./components/hooks/useTextAlign";
import { useRgbColor } from "./components/hooks/useRgbColor";

export default function App() {
  const { align, setAlign } = useTextAlign();
  const { rgb, colorString, hexString, updateChannel, resetColor } =
    useRgbColor();

  return (
    <div>
      <Navbar />

      <main className="app-main" style={{ textAlign: align }}>
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route
            path="/font-size"
            element={
              <section className="widget-page">
                <h1>Font Size Widget</h1>
                <p>Click A- or A+ to scale the text size across all pages.</p>
                <FontSizeWidget />
              </section>
            }
          />

          <Route
            path="/text-align"
            element={
              <section className="widget-page">
                <h1>Text Alignment Widget</h1>
                <p>
                  Choose an alignment to shift how text is positioned across the
                  app.
                </p>
                <TextAlignWidget align={align} onChange={setAlign} />
              </section>
            }
          />

          <Route
            path="/rgb-slider"
            element={
              <section className="widget-page">
                <h1>RGB Color Slider</h1>
                <p style={{ color: colorString }}>
                  Adjust the Red, Green, and Blue sliders to preview and apply a
                  custom color.
                </p>
                <RgbSliderWidget
                  rgb={rgb}
                  colorString={colorString}
                  hexString={hexString}
                  onChange={updateChannel}
                  onReset={resetColor}
                />
              </section>
            }
          />

          <Route
            path="/clock"
            element={
              <section className="widget-page">
                <h1>Live Clock Widget</h1>
                <p>
                  Use the button below to mount or unmount the class-based clock
                  component.
                </p>
                <ClockWidget />
              </section>
            }
          />

          <Route
            path="/color-name"
            element={
              <section className="widget-page">
                <h1>Color Name Input</h1>
                <ColorNameWidget />
              </section>
            }
          />

          <Route
            path="/greeting-toggle"
            element={
              <section className="widget-page">
                <h1>Greeting Toggle</h1>
                <GreetingToggle />
              </section>
            }
          />

          <Route
            path="/show-hide"
            element={
              <section className="widget-page">
                <h1>Show / Hide Widget</h1>
                <ShowHideWidget />
              </section>
            }
          />

          <Route
            path="/counter"
            element={
              <section className="widget-page">
                <h1>Counter Widget</h1>
                <CounterWidget />
              </section>
            }
          />

          {/* 404 Catch-All Route */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}
