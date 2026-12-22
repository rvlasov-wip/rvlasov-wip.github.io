// Accretion / dilution. Money and share counts in millions, rates in percent.
function mergerMaths(d) {
  const offer = d.tPrice * (1 + d.premium / 100) * d.tShares;
  const newShares = offer * d.stock / 100 / d.aPrice;
  const interest = offer * (1 - d.stock / 100) * d.rate / 100;
  const keep = 1 - d.tax / 100;
  const shares = d.aShares + newShares;
  const base = d.aIncome + d.tIncome - (interest + d.amort) * keep;   // before synergies
  const oldEps = d.aIncome / d.aShares, newEps = (base + d.synergies * keep) / shares;
  return {
    offer, newShares, oldEps, newEps,
    accretion: oldEps > 0 ? (newEps / oldEps - 1) * 100 : null,       // a percentage of a loss means nothing
    acquirerPE: d.aIncome > 0 ? d.aPrice / oldEps : null,
    offerPE: d.tIncome > 0 ? offer / d.tIncome : null,
    targetOwns: newShares / shares * 100,
    breakEven: (oldEps * shares - base) / keep,                       // pre-tax synergies for zero change in EPS
  };
}

if (typeof module !== "undefined") module.exports = mergerMaths;
else document.querySelectorAll(".merger").forEach(form => {
  const PREMIUMS = [0, 10, 20, 30, 40, 50], STOCK = [0, 25, 50, 75, 100];
  const inputs = [...form.querySelectorAll("input")], out = name => form.querySelector(`[data-out="${name}"]`);
  const num = (v, dp = 1) => v === null ? "n/a" : v.toLocaleString("en-GB", { minimumFractionDigits: dp, maximumFractionDigits: dp });
  const pct = v => v === null ? "n/a" : (v >= 0.05 ? "+" : v <= -0.05 ? "−" : "") + num(Math.abs(v)) + "%";
  const saved = new URLSearchParams(location.hash.slice(1));
  inputs.forEach(i => { if (saved.has(i.name)) i.value = saved.get(i.name); });

  function draw() {
    inputs.forEach(i => { const o = i.parentElement.querySelector("output"); if (o) o.textContent = i.value + i.dataset.unit; });
    const ok = inputs.every(i => i.value !== "" && i.checkValidity());
    out("error").hidden = ok; out("results").hidden = !ok;
    if (!ok) return;
    const d = Object.fromEntries(inputs.map(i => [i.name, i.valueAsNumber])), r = mergerMaths(d);
    const word = r.accretion === null ? "The acquirer makes no profit, so accretion can't be measured."
      : Math.abs(r.accretion) < 0.05 ? "Break-even" : r.accretion > 0 ? "Accretive" : "Dilutive";
    out("headline").textContent = pct(r.accretion);
    out("headline").dataset.sign = Math.sign(Math.round(r.accretion * 10));
    out("word").textContent = word;
    out("eps").textContent = `${num(r.oldEps, 2)} → ${num(r.newEps, 2)}`;
    out("pe").textContent = `${num(r.acquirerPE)}x / ${num(r.offerPE)}x`;
    out("offer").textContent = `${num(r.offer, 0)}m`;
    out("owns").textContent = `${num(r.targetOwns)}%`;
    out("even").textContent = r.breakEven > 0 ? `${num(r.breakEven)}m a year` : `none (${num(-r.breakEven)}m cushion)`;
    out("grid").innerHTML = `<tr><th scope="col">Stock</th>${PREMIUMS.map(p => `<th scope="col">${p}%</th>`).join("")}</tr>` + STOCK.map(s =>
      `<tr><th scope="row">${s}%</th>${PREMIUMS.map(p => {
        const v = mergerMaths({ ...d, premium: p, stock: s }).accretion, here = p === d.premium && s === d.stock;
        return `<td style="--w:${Math.min(45, Math.abs(v) * 3).toFixed(0)}%" data-sign="${Math.sign(v)}"${here ? ' class="here" aria-current="true"' : ""}>${pct(v)}</td>`;
      }).join("")}</tr>`).join("");
  }
  form.addEventListener("input", () => {
    draw();
    history.replaceState(null, "", "#" + new URLSearchParams(inputs.map(i => [i.name, i.value])));
  });
  form.addEventListener("submit", e => e.preventDefault());
  draw();
});
