import './slider.css'

export default function LevelSlider({
  value,
  onValueChange,
  minLevel,
  maxLevel,
  readOnly = false,
  color = "#666",
}) {
  const min = Number(minLevel);
  const max = Number(maxLevel);
  const level = Number(value);
  const progress = ((level - min) / (max - min)) * 100;

  return (
    <input
      className="level-range"
      type="range"
      min={min}
      max={max}
      value={level}
      onChange={event => onValueChange?.(Number(event.target.value))}
      disabled={readOnly}
      style={{
        "--range-progress": `${progress}%`,
        "--range-fill-color": color,
      }}
    />
  );
}
