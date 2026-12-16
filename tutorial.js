// Beginner D3 & Vega-Lite tutorial for the Learn tab. Each lesson: text + optional live demos.
// demo kinds: "d3" (editable code run in a sandbox with d3 loaded), "vl" (editable Vega-Lite spec),
// "join" (enter/update/exit visualizer), "scale" (step-by-step linear scale calculator).
window.TUTORIAL = [
{t:"1 · What D3 actually does", h:`
<p><b>D3 doesn't have a "make a bar chart" button.</b> It's a toolkit for three jobs: (1) <b>find</b> elements on the page, (2) <b>attach data</b> to them, and (3) <b>set their attributes from that data</b>. The chart is just ordinary SVG shapes that D3 sized and positioned for you.</p>
<p><b>SVG in 60 seconds.</b> An <code>&lt;svg&gt;</code> is a drawing canvas. Inside it you place shapes:</p>
<ul><li><code>&lt;rect x y width height fill&gt;</code> — bars</li><li><code>&lt;circle cx cy r fill&gt;</code> — dots</li><li><code>&lt;text x y&gt;</code> — labels</li><li><code>&lt;line&gt;</code>, <code>&lt;path d="…"&gt;</code> — lines and any shape</li><li><code>&lt;g transform="translate(x,y)"&gt;</code> — a group you can move as one</li></ul>
<p><b>The #1 gotcha:</b> (0, 0) is the <b>top-left</b> corner, and <b>y grows downward</b>. That's why bar charts flip their y range later.</p>
<p>Edit the code below and press Run. Try changing <code>cx</code>, the color, or the rect's height.</p>`,
demos:[{kind:"d3", code:`// The page has: <svg id="chart" width="460" height="200">
const svg = d3.select("#chart");

svg.append("rect")            // add a rectangle
  .attr("x", 20).attr("y", 40)
  .attr("width", 120).attr("height", 80)
  .attr("fill", "steelblue");

svg.append("circle")          // add a circle
  .attr("cx", 260).attr("cy", 80).attr("r", 40)
  .attr("fill", "orange");

svg.append("text")
  .attr("x", 20).attr("y", 170)
  .text("y = 170 is near the BOTTOM");`}]},
{t:"2 · Selecting elements", h:`
<ul><li><code>d3.select(sel)</code> → the <b>first</b> match only.</li><li><code>d3.selectAll(sel)</code> → <b>every</b> match.</li>
<li>Selectors are CSS: <code>"#chart"</code> = id, <code>".bar"</code> = class, <code>"circle"</code> = tag, <code>"p &gt; span"</code> = spans directly inside a p.</li></ul>
<p>Then you <b>chain</b> methods; each one applies to <b>every</b> element in the selection (no loops):</p>
<ul><li><code>.attr(name, value)</code> — SVG attributes (x, y, width, fill, r…)</li><li><code>.style(name, value)</code> — CSS styles</li><li><code>.text(str)</code> — text content</li><li><code>.append(tag)</code> — adds a child and returns the <b>new</b> element(s)</li><li><code>.remove()</code> — deletes</li><li><code>.on("click", fn)</code> — events</li></ul>
<p><b>Exam habit (midterm Q5):</b> read the function name first (select = one, selectAll = all), then the selector symbol (# id, . class, bare word = tag).</p>
<p>Try: change <code>selectAll</code> to <code>select</code> and see only the first circle turn red.</p>`,
demos:[{kind:"d3", code:`const svg = d3.select("#chart");
// make 4 circles (we'll learn data binding next)
[60, 160, 260, 360].forEach(x =>
  svg.append("circle").attr("cx", x).attr("cy", 100).attr("r", 30)
     .attr("class", "dot").attr("fill", "lightgray"));

d3.selectAll(".dot").attr("fill", "tomato");   // try d3.select(".dot")`}]},
{t:"3 · Binding data", h:`
<p><code>selection.data(array)</code> pairs elements with data items <b>by position</b>: element 0 gets array[0], element 1 gets array[1]…</p>
<p>After that, any attribute can be a <b>function</b> instead of a fixed value. D3 calls it for each element with:</p>
<ul><li><code>d</code> — that element's data item</li><li><code>i</code> — its index (0, 1, 2…)</li></ul>
<p><code>.attr("width", d =&gt; d * 2)</code> means "each bar's width is twice its number". <code>.attr("y", (d, i) =&gt; i * 30)</code> stacks them 30px apart.</p>
<p>Try changing the data array or the <code>* 2</code>.</p>`,
demos:[{kind:"d3", code:`const data = [127, 61, 256, 71];
const svg = d3.select("#chart");

svg.selectAll("rect")
  .data(data)          // pair each number with a rect
  .join("rect")        // make exactly one rect per number (next lesson)
  .attr("x", 10)
  .attr("y", (d, i) => i * 40 + 10)   // i = position
  .attr("height", 30)
  .attr("width", d => d)              // d = the number
  .attr("fill", "steelblue");`}]},
{t:"4 · Enter, update, exit (and join)", h:`
<p>When you call <code>.data()</code>, D3 compares <b>how many elements exist</b> (n) with <b>how many data items</b> you gave (m):</p>
<ul><li><b>update</b> = pairs that already have both an element and a datum → <b>min(n, m)</b></li><li><b>enter</b> = extra data with no element yet → <b>m − n</b> (if m &gt; n). Create them with <code>.enter().append("rect")</code>.</li><li><b>exit</b> = extra elements with no data → <b>n − m</b> (if n &gt; m). Delete them with <code>.exit().remove()</code>.</li></ul>
<p><code>.join("rect")</code> does all three at once (and merges enter + update so later <code>.attr</code> calls hit both).</p>
<p><b>With a key function</b> <code>.data(data, d =&gt; d.name)</code>, matching is by key instead of position: same key → update, new key → enter, missing key → exit. Keys keep each bar attached to the same datum during sorting/animation ("object constancy").</p>
<p>Use the visualizer: set how many rects exist and type a data array. Then check yourself in <b>Practice → Drills → Calculate: enter / update / exit</b>.</p>`,
demos:[{kind:"join"}]},
{t:"5 · Scales (how to compute them by hand)", h:`
<p>Data values rarely equal pixels, so a <b>scale</b> maps the <b>domain</b> (data values) to the <b>range</b> (pixels or colors).</p>
<p><b>Linear:</b> find how far x is through the domain (a fraction t), then go that far through the range:</p>
<p style="text-align:center"><b>t = (x − d0)/(d1 − d0) &nbsp;→&nbsp; y = r0 + t·(r1 − r0)</b></p>
<ul><li>Midterm Q7: domain [0, 100], range [300, 0]. x(25): t = 0.25 → 300 + 0.25·(0 − 300) = <b>225</b>.</li>
<li>Outside the domain it <b>keeps going</b>: x(125): t = 1.25 → 300 − 375 = <b>−75</b>. Add <code>.clamp(true)</code> to stop at the range ends (→ 0).</li>
<li><code>.invert(y)</code> runs it backwards (pixels → data). <code>.nice()</code> rounds the domain ends (0–247 → 0–250).</li>
<li><b>Piecewise:</b> domain [0,10,20,30], range [0,100,120,220]. Find the segment first: 15 is halfway between 10→100 and 20→120 → <b>110</b>.</li></ul>
<p><b>Ordinal</b> (<code>d3.scaleOrdinal</code>): i-th domain value → i-th range value. Not in the domain? <code>.unknown(v)</code> returns v; without it D3 appends the value to the domain and cycles the range. If the range is shorter than the domain, it cycles too.</p>
<p><b>Band</b> (<code>d3.scaleBand</code>): splits the range into equal slots for categories. <code>.bandwidth()</code> = one slot's width. With no padding: width ÷ n.</p>
<p><b>Why <code>range([height, 0])</code>?</b> SVG's y points down, so flipping the range puts 0 at the bottom. Bars must use <code>domain([0, d3.max(data)])</code> so they start at 0.</p>
<p>Use the calculator to see every step, then drill it with <b>Calculate: linear / piecewise / ordinal / band</b>.</p>`,
demos:[{kind:"scale"}]},
{t:"6 · Axes, margins and groups", h:`
<ol><li>Make a scale.</li><li>Make an axis generator from it: <code>d3.axisBottom(x)</code> (ticks below the line) or <code>d3.axisLeft(y)</code>.</li><li>Draw it into a group: <code>svg.append("g").call(axis)</code>.</li><li>Move the group with <code>.attr("transform", "translate(x, y)")</code> — an x-axis goes to the bottom: <code>translate(0, height)</code>.</li></ol>
<p><b>Margins:</b> shift the whole chart by a padding so labels aren't cut off, and make the scales' ranges smaller than the SVG.</p>
<p><b>Groups:</b> put a bar and its label in the same <code>&lt;g&gt;</code> and move the group, so both share one y position. When data changes, re-select the rect/text inside each group with <code>select()</code> so the new data passes down.</p>`,
demos:[{kind:"d3", code:`const data = [{name:"A", v:30}, {name:"B", v:80}, {name:"C", v:45}, {name:"D", v:60}];
const W = 460, H = 200, m = {top:10, right:10, bottom:30, left:40};
const svg = d3.select("#chart");
const g = svg.append("g").attr("transform", \`translate(\${m.left},\${m.top})\`);
const w = W - m.left - m.right, h = H - m.top - m.bottom;

const x = d3.scaleBand().domain(data.map(d => d.name)).range([0, w]).padding(0.2);
const y = d3.scaleLinear().domain([0, d3.max(data, d => d.v)]).nice().range([h, 0]);

g.selectAll("rect").data(data).join("rect")
  .attr("x", d => x(d.name)).attr("width", x.bandwidth())
  .attr("y", d => y(d.v)).attr("height", d => h - y(d.v))
  .attr("fill", "steelblue");

g.append("g").attr("transform", \`translate(0,\${h})\`).call(d3.axisBottom(x));
g.append("g").call(d3.axisLeft(y).ticks(4));`}]},
{t:"7 · Events, transitions and keys", h:`
<ul><li><code>.on("click", (event, d) =&gt; …)</code> runs code when an element is clicked; <code>d</code> is its data.</li>
<li><code>.transition().duration(750)</code> animates the attribute changes that follow (positions, sizes, colors).</li>
<li>When sorting/updating, pass a <b>key</b>: <code>.data(data, d =&gt; d.name)</code>. Without it, bars match by index and swap values instead of moving.</li></ul>
<p>Click "Run", then click any bar to grow it. Try removing the key function and compare.</p>`,
demos:[{kind:"d3", code:`let data = [{name:"A", v:40}, {name:"B", v:90}, {name:"C", v:60}, {name:"D", v:20}];
const svg = d3.select("#chart");
const x = d3.scaleLinear().domain([0, 150]).range([0, 400]);

function draw() {
  svg.selectAll("rect")
    .data(data, d => d.name)             // key function
    .join("rect")
    .attr("height", 30).attr("x", 10).attr("fill", "steelblue")
    .on("click", (event, d) => { d.v += 20; data.sort((a, b) => b.v - a.v); draw(); })
    .transition().duration(600)
    .attr("y", (d, i) => i * 45 + 10)
    .attr("width", d => x(d.v));
}
draw();`}]},
{t:"8 · Lines, layouts and maps (big picture)", h:`
<p><b>Generators</b> turn data into SVG path strings: <code>d3.line().x(d =&gt; x(d.date)).y(d =&gt; y(d.value))</code> → put it in a <code>&lt;path d=…&gt;</code>.</p>
<p><b>Layouts</b> don't draw — they <b>compute positions</b>, then you draw:</p>
<table class="kt"><tr><th>Layout</th><th>Gives you</th><th>Draw with</th></tr>
<tr><td>d3.pie()</td><td>startAngle, endAngle</td><td>d3.arc()</td></tr>
<tr><td>d3.chord(matrix)</td><td>chords + groups</td><td>d3.ribbon(), d3.arc()</td></tr>
<tr><td>d3.tree()</td><td>x, y per node</td><td>circles + links</td></tr>
<tr><td>d3.treemap()</td><td>x0, y0, x1, y1</td><td>rects (call root.sum first)</td></tr>
<tr><td>forceSimulation</td><td>x, y updated every "tick"</td><td>circles + lines</td></tr></table>
<p>Hierarchies come from <code>d3.hierarchy</code> (nested JSON) or <code>d3.stratify</code> (CSV with parent ids). Forces: <code>forceLink</code> (springs), <code>forceManyBody</code> (−30 = repel), <code>forceCenter</code>, <code>forceCollide</code>; <code>fx/fy</code> pin a node.</p>
<p><b>Maps:</b> GeoJSON (or TopoJSON → <code>topojson.feature</code>) + a <b>projection</b> (<code>d3.geoAlbersUsa()</code>) + <code>d3.geoPath(projection)</code> → state paths. Points: <code>projection([lon, lat])</code> — longitude first!</p>`,
demos:[{kind:"d3", code:`// A pie: the layout computes angles, d3.arc draws them
const data = [30, 50, 20];
const svg = d3.select("#chart").append("g").attr("transform", "translate(230,100)");
const arcs = d3.pie()(data);           // [{data:30, startAngle:…, endAngle:…}, …]
const arc = d3.arc().innerRadius(40).outerRadius(90);
svg.selectAll("path").data(arcs).join("path")
  .attr("d", arc)
  .attr("fill", (d, i) => ["steelblue", "orange", "teal"][i]);
console.log(arcs.map(a => a.startAngle.toFixed(2) + "–" + a.endAngle.toFixed(2)));`}]},
{t:"9 · Vega-Lite: charts as JSON", h:`
<p>Vega-Lite is <b>declarative</b>: you describe <i>what</i> you want, and it builds scales, axes and legends for you. (D3 = you write every step; Vega = declarative but you spell out scales/axes; Vega-Lite = shortest.)</p>
<p>Every spec has three parts:</p>
<ul><li><b>data</b> — <code>{"values": [...]}</code> inline or <code>{"url": "file.csv"}</code></li>
<li><b>mark</b> — <code>"bar"</code>, <code>"point"</code>, <code>"line"</code>, <code>"area"</code>, <code>"tick"</code>…</li>
<li><b>encoding</b> — channel → field + <b>type</b>: <code>nominal</code> (categories), <code>ordinal</code> (ordered), <code>quantitative</code> (numbers), <code>temporal</code> (dates)</li></ul>
<p>Power-ups on a channel: <code>"aggregate": "mean"/"count"/"sum"/"max"</code> · <code>"bin": true</code> (histogram) · <code>"timeUnit": "month"</code> (collapse years) or <code>"yearmonth"</code> (keep them). Transforms: <code>{"calculate": "datum.a - datum.b", "as": "c"}</code>. A <code>color</code> on bars stacks them; <code>column</code>/<code>row</code> makes small multiples.</p>
<p>Edit the spec and press Run. Try: change <code>"mean"</code> to <code>"max"</code>, swap x and y, or change <code>"bar"</code> to <code>"point"</code>.</p>`,
demos:[{kind:"vl", code:`{
  "data": {"values": [
    {"a": "C", "b": 2}, {"a": "C", "b": 7}, {"a": "C", "b": 4},
    {"a": "D", "b": 1}, {"a": "D", "b": 2}, {"a": "D", "b": 6},
    {"a": "E", "b": 8}, {"a": "E", "b": 4}, {"a": "E", "b": 7}
  ]},
  "mark": "bar",
  "encoding": {
    "y": {"field": "a", "type": "nominal"},
    "x": {"aggregate": "mean", "field": "b", "type": "quantitative", "title": "Mean of b"}
  }
}`},{kind:"vl", code:`{
  "data": {"url": "https://cdn.jsdelivr.net/npm/vega-datasets@2/data/seattle-weather.csv"},
  "mark": "bar",
  "encoding": {
    "x": {"timeUnit": "month", "field": "date", "type": "ordinal", "title": "Month"},
    "y": {"aggregate": "count", "type": "quantitative"},
    "color": {"field": "weather", "type": "nominal"}
  }
}`}]},
{t:"10 · How to attack D3 questions on the exam", h:`
<ol><li><b>Selections:</b> select = first, selectAll = all; then read the selector (#, ., tag).</li>
<li><b>Data joins:</b> write n (elements already there) and m (data length). update = min, enter = m − n, exit = n − m (never negative). With a key: compare the key sets.</li>
<li><b>Scales:</b> write t = (x − d0)/(d1 − d0), then r0 + t(r1 − r0). Check if x is outside the domain (extrapolate unless clamp). For piecewise, find the segment first.</li>
<li><b>Ordinal:</b> count positions from 0. Unknown value → .unknown() value, or append and cycle.</li>
<li><b>Code reading:</b> say each line out loud: "select the svg, select all rects, bind data, make one rect per item, set width to d times 2…"</li>
<li><b>Vega-Lite:</b> find mark + each channel's field and type; aggregate/bin/timeUnit tell you what's summarized.</li></ol>
<p>Then go to <b>Practice → Drills</b> and do the "Calculate" drills until they feel automatic — they're endless and show the worked steps.</p>`},
];
