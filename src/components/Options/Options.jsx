import css from "./Options.module.css";

export default function Options({ onUpdate, onReset, total }) {
  return (
    <div className={css.wrapper}>
      <button className={css.btn} onClick={() => onUpdate("good")}>
        Good
      </button>
      <button className={css.btn} onClick={() => onUpdate("neutral")}>
        Neutral
      </button>
      <button className={css.btn} onClick={() => onUpdate("bad")}>
        Bad
      </button>

      {total > 0 && (
        <button className={css.reset} onClick={onReset}>
          Reset
        </button>
      )}
    </div>
  );
}