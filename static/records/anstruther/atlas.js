// Coordinates locate towns or battlefields. River and island entries are approximate.
const episodes = [
  ['1547 · Pinkie Cleugh', -3.02, 55.93, 'Andrew Anstruther died east of Edinburgh when the English defeated the Scottish army. His son’s inheritance record preserves the place.'],
  ['1578 · Anstruther Wester', -2.71, 56.22, 'The diplomat Robert Anstruther appears in the parish records of this Fife coast town.'],
  ['1617 · Doncaster', -1.13, 53.52, 'The parish register records Robert Anstruther and Mary Swift marrying here on April 22.'],
  ['1625 · Denmark', 12.57, 55.68, 'Robert delivered £46,000 to the Danish king during the Thirty Years’ War. Copenhagen marks the court’s country, with the exact handover site unknown.'],
  ['1644 · Marston Moor', -1.3, 53.96, 'West of York, James Lumsden fought with the Scottish and Parliamentary allies. His battle plan survives.'],
  ['1650 · Dunbar', -2.5, 55.98, 'Cromwell defeated the Scottish army near the coast. James Lumsden and his brother William became prisoners.'],
  ['1651 · Worcester', -2.22, 52.18, 'Charles II’s march south ended in defeat. Later biographers place Philip Anstruther among the captured Royalists.'],
  ['1707 · Edinburgh', -3.19, 55.95, 'Robert of Balcaskie supported Union in the Scottish Parliament. His grandson would serve the new British state.'],
  ['1773 · Crown Point', -73.43, 44.03, 'After the fort burned, Captain William Anstruther asked for men to salvage guns from the ruins.'],
  ['1775 · St Lawrence River', -73.12, 46.04, 'The Reading return dates William’s capture on the river to November 18. The marker shows the campaign area near the Richelieu, not an identified capture site.'],
  ['1776 · Reading', -75.93, 40.34, 'William was held in Pennsylvania. Congress’s account lists forty weeks of prisoner allowances.'],
  ['1783 · St George’s, Bermuda', -64.68, 32.38, 'Major Anstruther commanded five companies and petitioned for soldiers lodged in the jail.'],
  ['1794 · Guernsey', -2.54, 49.46, 'William became commandant. In 1803 his daughter Euphemia married Peter Nicholas Maingy at St Peter Port, according to the family papers.'],
  ['1804 · Weymouth', -2.45, 50.61, 'William wrote to Euphemia about meeting George III. A typescript survives among the family papers.']
];
const atlas = document.querySelector('#anstruther-atlas');
if (atlas) {
  atlas.innerHTML = '<h3>Explore the family atlas</h3><label>Choose an event <select></select></label><svg role="img" width="100%" height="235" xmlns="http://www.w3.org/2000/svg"><title></title><rect width="360" height="180" fill="#254858"/><image href="/records/anstruther/land.svg" width="360" height="180"/><circle r=".45" fill="#b83e23" stroke="white" stroke-width=".14"/></svg><p aria-live="polite"></p><button type="button">← Earlier</button> <button type="button">Later →</button><small> · Coastlines from Natural Earth</small>';
  const select = atlas.querySelector('select');
  const map = atlas.querySelector('svg');
  const [previous, next] = atlas.querySelectorAll('button');
  episodes.forEach(([title], index) => select.add(new Option(title, index)));
  function show(index) {
    const [title, longitude, latitude, description] = episodes[index];
    select.selectedIndex = index;
    const x = longitude + 180;
    const y = 90 - latitude;
    const span = longitude < -30 ? 35 : 16;
    map.setAttribute('viewBox', [x - span, y - span / 2, span * 2, span].join(' '));
    map.querySelector('title').textContent = title;
    map.querySelector('circle').setAttribute('cx', x);
    map.querySelector('circle').setAttribute('cy', y);
    atlas.querySelector('p').textContent = description;
    previous.disabled = index === 0;
    next.disabled = index === episodes.length - 1;
  }
  select.onchange = () => show(select.selectedIndex);
  previous.onclick = () => show(select.selectedIndex - 1);
  next.onclick = () => show(select.selectedIndex + 1);
  show(0);
}
