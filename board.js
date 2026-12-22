const LABELS = {
  G: "Goals",
  A: "Assists",
  "+/-": "Plus minus",
  PIM: "Penalty minutes",
  PPG: "Power-play goals",
  PPA: "Power-play assists",
  SHP: "Shorthanded points",
  GWG: "Game-winning goals",
  SOG: "Shots on goal",
  FW: "Faceoffs won",
  HIT: "Hits",
  BLK: "Blocks",
  W: "Goalie wins",
  L: "Goalie losses",
  GAA: "Goals against average",
  SV: "Saves",
  "SV%": "Save percentage",
  SHO: "Shutouts",
};

const state = { team: "all", category: "G" };

function barWidth(category, value, max) {
  const amount = Math.abs(Number(value) || 0);
  if (category.lower_better) {
    const floor = Math.min(...category.ranks.map((row) => Math.abs(row.value) || 0));
    const span = Math.max(max - floor, 0.0001);
    return Math.max(8, ((max - amount) / span) * 100);
  }
  return Math.max(8, (amount / max) * 100);
}

function formatValue(category, value) {
  if (value == null) return "—";
  if (category === "SV%") return Number(value).toFixed(3).replace(/^0/, "");
  if (category === "GAA") return Number(value).toFixed(2);
  if (Number.isInteger(Number(value))) return String(value);
  return String(Math.round(Number(value) * 10) / 10);
}

function teamById(id) {
  return BOARD.teams.find((team) => team.team_id === id);
}

function scoreLine(person, opponent, score) {
  return `${person} ${score.wins}, ${opponent} ${score.losses}`;
}

function render() {
  const app = document.getElementById("app");
  const selected = state.team === "all" ? null : BOARD.teams.find((team) => team.id === state.team);
  const category = BOARD.categories.find((item) => item.category === state.category);
  const calls = BOARD.calls.filter((call) => !selected || call.team_id === selected.team_id);
  const leader = category.ranks[0];
  const max = Math.max(...category.ranks.map((row) => Math.abs(row.value) || 0), 0.0001);

  app.innerHTML = `
    <section class="hero">
      <h1>Who led.<br /><em>Who left it sitting.</em></h1>
      <p>${BOARD.note} Every category is the season total from those finished weeks. Each bench or IR line is one swap.</p>
    </section>
    <div class="chips" id="teams">
      <button class="chip ${state.team === "all" ? "on" : ""}" data-team="all" type="button">All teams</button>
      ${BOARD.teams.map((team) => `
        <button class="chip ${state.team === team.id ? "on" : ""}" data-team="${team.id}" type="button">${team.person}</button>
      `).join("")}
    </div>
    <section class="section">
      <h2>Category leaders</h2>
      <div class="lead">
        ${BOARD.categories.map((item) => {
          const top = item.ranks[0];
          return `<article class="leader">
            <div><b>${LABELS[item.category]}</b><span>${top.person} · ${top.team}</span></div>
            <strong>${formatValue(item.category, top.value)}</strong>
          </article>`;
        }).join("")}
      </div>
    </section>
    <section class="section">
      <h2>${LABELS[category.category]}</h2>
      <p class="note">${category.lower_better ? "Lower is better." : "Higher is better."} ${leader.person} is first.</p>
      <div class="cats">
        ${BOARD.categories.map((item) => `
          <button class="cat ${item.category === state.category ? "on" : ""}" data-cat="${item.category}" type="button">${item.category}</button>
        `).join("")}
      </div>
      <div class="rows">
        ${category.ranks.map((row) => `
          <div class="row">
            <em>${row.rank}</em>
            <div><b>${row.person}</b><span>${row.team}</span></div>
            <strong>${formatValue(category.category, row.value)}</strong>
            <div class="bar"><i style="width:${barWidth(category, row.value, max)}%"></i></div>
          </div>
        `).join("")}
      </div>
    </section>
    ${selected ? teamSheet(selected) : standings()}
    <section class="section">
      <h2>${selected ? `${selected.person} left these` : "Left on the bench or IR"}</h2>
      <p class="note">Each line starts that player for one day and sits one legal starter. The week is then scored again. A line is here only when that one swap wins more categories.</p>
      <div class="rows">
        ${calls.length ? calls.map(callCard).join("") : `<p class="note">No single swap in these weeks wins more categories${selected ? ` for ${selected.person}` : ""}.</p>`}
      </div>
    </section>
    <p class="note">IR days that Yahoo left blank were filled from the NHL game that day, and only when that player actually played. Week 13 is still open. Place through week 12 is a standing.</p>
  `;

  app.querySelectorAll("[data-team]").forEach((button) => {
    button.addEventListener("click", () => {
      state.team = button.dataset.team;
      render();
    });
  });
  app.querySelectorAll("[data-cat]").forEach((button) => {
    button.addEventListener("click", () => {
      state.category = button.dataset.cat;
      render();
    });
  });
}

function standings() {
  return `<section class="section">
    <h2>Matchups through week 12</h2>
    <div class="rows">
      ${BOARD.teams.map((team, index) => `
        <div class="row">
          <em>${index + 1}</em>
          <div><b>${team.person}</b><span>${team.team}</span></div>
          <strong>${team.record.w}–${team.record.l}–${team.record.t}</strong>
          <span class="catsline">Categories ${team.record.cat_w}–${team.record.cat_l}–${team.record.cat_t}</span>
        </div>
      `).join("")}
    </div>
  </section>`;
}

function teamSheet(team) {
  return `<section class="section">
    <div class="team-card">
      <h3>${team.person}</h3>
      <p class="record">${team.team}. Matchups ${team.record.w}–${team.record.l}–${team.record.t}. Categories ${team.record.cat_w}–${team.record.cat_l}–${team.record.cat_t}. ${team.missed} single swaps would have won more categories. ${team.flip_weeks.length} of those weeks could have become a win.</p>
      <div class="statgrid">
        ${BOARD.categories.map((item) => {
          const row = item.ranks.find((entry) => entry.team_id === team.team_id);
          return `<div><b>${row.rank}</b><span>${LABELS[item.category]} · ${formatValue(item.category, row.value)}</span></div>`;
        }).join("")}
      </div>
    </div>
  </section>`;
}

function callCard(call) {
  const where = call.slot === "BN" ? "on the bench" : `on ${call.slot}`;
  const sat = call.sat ? `sat ${call.sat}` : "used an open slot";
  const flip = call.before_result !== call.after_result
    ? ` That changes the week from a ${call.before_result} to a ${call.after_result}.`
    : "";
  return `<article class="call">
    <h3>${call.person} · week ${call.week}</h3>
    <p>${call.date}. ${call.person} left ${call.player} ${where}. If ${call.person} started ${call.player} and ${sat}, the week against ${call.opponent} goes from ${scoreLine(call.person, call.opponent, call.before)} to ${scoreLine(call.person, call.opponent, call.after)}.${flip}</p>
  </article>`;
}

render();
