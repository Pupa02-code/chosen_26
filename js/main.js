(() => {
  const STORAGE_KEY = "youth-conference-checklist-v2";
  const checkboxes = [...document.querySelectorAll("#checklist input[type='checkbox']")];

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    checkboxes.forEach((box, i) => {
      box.checked = Boolean(saved[i]);
    });
  } catch {
    /* ignore bad storage */
  }

  const persist = () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(checkboxes.map((box) => box.checked))
    );
  };

  checkboxes.forEach((box) => box.addEventListener("change", persist));
})();
