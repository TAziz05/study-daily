// Interactive drills: classify, order, match, fill-in (typed) and generated calculations.
// Each drill: {id, track, L, title, type, how, ...}. Generated drills ("compute") build a fresh problem every time.
(() => {
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const sample = (a, n) => { const c = a.slice(); for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; } return c.slice(0, n); };
const fmt = x => Number.isInteger(x) ? String(x) : String(Math.round(x * 100) / 100);
const arr = a => "[" + a.join(", ") + "]";
const sarr = a => "[" + a.map(s => `"${s}"`).join(", ") + "]";

const D = [];
const add = d => D.push(d);

// ===================== VIZ: CLASSIFY =====================
add({id:"dv-attr", track:"dataviz", L:"07 – Data Abstraction", title:"Attribute types", type:"classify", pick:8,
 how:"Tag each attribute as categorical, ordinal or quantitative (use the midterm key's rules: dates are quantitative).",
 cats:["Categorical","Ordinal","Quantitative"], items:[
 ["Order ID",0],["Country",0],["Zip code",0],["Blood type",0],["Product name",0],["Favorite color",0],["Movie genre",0],["Customer email",0],
 ["T-shirt size (S, M, L, XL)",1],["Star rating (1–5 stars)",1],["Order priority (Low/Medium/High/Urgent)",1],["Education level",1],["Class rank (1st, 2nd, 3rd)",1],["Product container (small box → jumbo box)",1],["Survey answer (disagree → agree)",1],
 ["Price ($)",2],["Temperature (°C)",2],["Order date",2],["Ship date",2],["Product base margin",2],["Height (cm)",2],["Number of visitors",2],["Population",2]]});
add({id:"dv-markchan", track:"dataviz", L:"09 – Visual Encoding", title:"Mark or channel?", type:"classify", pick:8,
 how:"Is it a mark (a geometric primitive that stands for an item) or a channel (a way to change a mark's look)?",
 cats:["Mark","Channel"], items:[["Point",0],["Line",0],["Area",0],["Bar (as an area)",0],["Dot in a scatterplot",0],["Link between two nodes",0],["Region on a map",0],
 ["Position",1],["Color hue",1],["Size",1],["Shape",1],["Length",1],["Tilt/angle",1],["Luminance",1],["Saturation",1],["Curvature",1],["Motion",1],["Area of a circle (as a magnitude)",1]]});
add({id:"dv-magid", track:"dataviz", L:"09 – Visual Encoding", title:"Magnitude or identity channel?", type:"classify", pick:8,
 how:"Magnitude channels show how much (ordered data). Identity channels show what/where (categorical data).",
 cats:["Magnitude","Identity"], items:[["Position on a common scale",0],["Length",0],["Tilt / angle",0],["Area (2D size)",0],["Depth (3D position)",0],["Color luminance",0],["Color saturation",0],["Curvature",0],["Volume",0],
 ["Spatial region",1],["Color hue",1],["Motion",1],["Shape",1]]});
add({id:"dv-cmap", track:"dataviz", L:"04 – Color", title:"Which kind of colormap?", type:"classify", pick:7,
 how:"Pick the colormap type each description shows.",
 cats:["Categorical","Sequential","Diverging"], items:[
 ["Red, blue, green, orange, purple for five product lines",0],["12 light/dark color pairs (ColorBrewer 'Paired')",0],["Distinct hues for political parties",0],
 ["Light yellow → dark blue for population density",1],["White → dark green for rainfall",1],["Light → dark gray for income",1],["Light blue → dark blue in 6 steps",1],
 ["Red → white → blue for temperature above/below average",2],["Brown → white → teal for election margin",2],["Orange → light gray → purple for profit/loss",2],["Red → orange → yellow → light blue → dark blue around a midpoint",2]]});
add({id:"dv-search", track:"dataviz", L:"12 – Tasks & Interaction", title:"Search task: lookup, locate, browse, explore", type:"classify", pick:6,
 how:"Lookup = know target & location · Locate = know target only · Browse = know location only · Explore = know neither.",
 cats:["Lookup","Locate","Browse","Explore"], items:[
 ["Find Utah on a U.S. map you know well",0],["Read the price of a latte on a menu you've used before",0],
 ["Find where 'Les Misérables' character Valjean sits in an unfamiliar network",1],["Find a specific gene in a big unfamiliar heatmap",1],
 ["Scan the Western states on a map for anything interesting",2],["Look through the 2020 column of a table for odd values",2],
 ["Open a brand-new dataset and look for any patterns",3],["Poke around a scatterplot matrix to see what stands out",3]]});
add({id:"dv-query", track:"dataviz", L:"12 – Tasks & Interaction", title:"Query: identify, compare, summarize", type:"classify", pick:6,
 how:"Identify = one target · Compare = some targets · Summarize = all targets.",
 cats:["Identify","Compare","Summarize"], items:[["What's the population of Ohio?",0],["Which company is ranked #1 in 2018?",0],["Is Japan's life expectancy higher than Mexico's?",1],["How do the three regions' sales differ?",1],["What's the overall distribution of ratings?",2],["What's the general trend in all temperatures since 1880?",2],["Which of these two cities has more rain?",1],["What is this one outlier's value?",0]]});
add({id:"dv-reduce", track:"dataviz", L:"18 – Filtering", title:"Filter, de-emphasize or aggregate?", type:"classify", pick:6,
 how:"Filter removes items · De-emphasize keeps them faded as context · Aggregate summarizes many items into fewer marks.",
 cats:["Filter","De-emphasize","Aggregate"], items:[["Show only movies from 1990–1999",0],["Hide every country except the top 10",0],["Text search shows only matching rows",0],
 ["Grey out unselected states but keep them on the map",1],["Brushed points stay colored; others turn light gray",1],["Faded lines for all other years behind 2024",1],
 ["Hexbin a 50,000-point scatterplot",2],["Histogram of ratings",2],["Box plot per group",2],["Show the monthly average instead of daily values",2]]});
add({id:"dv-eval", track:"dataviz", L:"15 – Tasks, Design & Evaluation", title:"Objective or subjective metric?", type:"classify", pick:6,
 how:"Objective = measured. Subjective = judged/reported by people.",
 cats:["Objective","Subjective"], items:[["Task completion time",0],["Number of errors",0],["Success rate",0],["Eye-tracking fixations",0],["Heart rate",0],["Ease-of-use rating",1],["Preference ranking",1],["Satisfaction score",1],["'It felt confusing' comment",1],["Perceived usefulness",1]]});
add({id:"dv-codekind", track:"dataviz", L:"D3 & Vega-Lite", title:"D3 or Vega-Lite?", type:"classify", pick:7,
 how:"Which library is this code from?",
 cats:["D3","Vega-Lite"], items:[["d3.selectAll(\"rect\").data(data).join(\"rect\")",0],["svg.append(\"g\").call(d3.axisBottom(x))",0],["d3.scaleLinear().domain([0, 100]).range([0, 500])",0],[".attr(\"width\", d => x(d))",0],["selection.transition().duration(500)",0],
 ["\"mark\": \"bar\"",1],["\"encoding\": {\"x\": {\"field\": \"a\", \"type\": \"nominal\"}}",1],["{\"bin\": true, \"field\": \"precipitation\"}",1],["\"timeUnit\": \"yearmonth\"",1],["vegaEmbed(\"#vis\", spec)",1]]});
add({id:"dv-prepost", track:"dataviz", L:"Midterm Review", title:"Midterm Q12-style: which mark type?", type:"classify", pick:6,
 how:"Classify the main mark in each chart (midterm key: bars count as 2D area marks).",
 cats:["0D point","1D line","2D area"], items:[["Plain scatterplot",0],["Bubble chart (size varies)",0],["Dot plot",0],["Line chart of stock price",1],["Edges in a node-link diagram",1],["Bar chart",2],["Choropleth region",2],["Treemap rectangle",2],["Stacked area chart band",2],["Strip plot ticks",0]]});

// ===================== VIZ: ORDER =====================
add({id:"dv-rankmag", track:"dataviz", L:"09 – Visual Encoding", title:"Rank the magnitude channels", type:"order", pick:6,
 how:"Most effective first.",
 items:["Position on a common scale","Position on unaligned scales","Length","Tilt / angle","Area","Depth (3D)","Color luminance","Curvature","Volume"]});
add({id:"dv-rankid", track:"dataviz", L:"09 – Visual Encoding", title:"Rank the identity channels", type:"order",
 how:"Most effective first.", items:["Spatial region","Color hue","Motion","Shape"]});
add({id:"dv-nested", track:"dataviz", L:"15 – Tasks, Design & Evaluation", title:"Nested model, outside → in", type:"order",
 how:"Outermost level first.", items:["Domain situation","Data/task abstraction","Visual encoding / interaction idiom","Algorithm"]});
add({id:"dv-gestalt", track:"dataviz", L:"03 – Perception", title:"Gestalt strength (midterm Q2)", type:"order",
 how:"Strongest grouping cue first.", items:["Enclosure","Connection","Similarity"]});
add({id:"dv-abstr", track:"dataviz", L:"D3 & Vega-Lite", title:"Level of abstraction", type:"order",
 how:"Lowest level (most code, most control) first.", items:["SVG / DOM","D3","Vega","Vega-Lite"]});
add({id:"dv-critique", track:"dataviz", L:"16 – Critiquing a Vis", title:"The 8 critique steps", type:"order", pick:6,
 how:"In the lecture's order.", items:["Data & tasks","Marks & channels","Effectiveness","Expressiveness","Scales","Context","Derived data","Other guidelines"]});
add({id:"dv-d3chain", track:"dataviz", L:"D3 & Vega-Lite", title:"Build a bar chart in D3", type:"order",
 how:"Put the method chain in a working order.", items:["d3.select(\"#chart\")",".selectAll(\"rect\")",".data(data)",".join(\"rect\")",".attr(\"width\", d => x(d))"]});
add({id:"dv-lam", track:"dataviz", L:"15 – Tasks, Design & Evaluation", title:"Evaluation scopes (Lam 2011)", type:"order",
 how:"From earliest to latest in a project.", items:["Pre-design","Design","Prototype","Deployment","Re-design"]});
add({id:"dv-think", track:"dataviz", L:"15 – Tasks, Design & Evaluation", title:"'Think broad' design space", type:"order",
 how:"Shrinking the design space, widest first.", items:["Know","Consider","Propose","Select"]});

// ===================== VIZ: MATCH =====================
add({id:"dv-colorspace", track:"dataviz", L:"04 – Color", title:"Color spaces (midterm Q4)", type:"match",
 how:"Match each color space to its property.", pairs:[["RGB","How computers/screens make color"],["CMYK","How printers make color"],["HSV / HSB","Most intuitive to humans"],["CIE LAB","Perceptually linear"]]});
add({id:"dv-taskchart", track:"dataviz", L:"21 – Tabular Data", title:"Task → chart", type:"match", pick:5,
 how:"Match each task to a good starting chart.", pairs:[["Compare magnitudes","Sorted bar chart"],["Part of a whole (2–3 parts)","Pie or stacked bar"],["Deviation from a baseline","Diverging bars"],["Rank changes over years","Bump chart"],["Relationship of two numbers","Scatterplot"],["Before vs after for 10 countries","Arrow chart"],["Distribution of one variable","Histogram"],["Many series compactly","Horizon graph"]]});
add({id:"dv-d3fn", track:"dataviz", L:"D3 & Vega-Lite", title:"D3 function → what it does", type:"match", pick:6,
 how:"Match each D3 call to its job.", pairs:[["d3.select()","First matching element"],["d3.selectAll()","All matching elements"],[".data()","Bind an array to the selection"],[".join(\"rect\")","Enter + update + exit in one call"],[".append()","Create a new child element"],["d3.scaleBand()","Equal slots for categories"],["d3.axisBottom()","Axis generator"],[".nice()","Round the domain to nice values"],[".clamp(true)","Keep outputs inside the range"],[".invert()","Range value → domain value"],["d3.max()","Largest value in an array"],["d3.line()","Path generator for a line"]]});
add({id:"dv-vl", track:"dataviz", L:"D3 & Vega-Lite", title:"Vega-Lite property → effect", type:"match", pick:5,
 how:"Match each Vega-Lite piece to what it does.", pairs:[["\"bin\": true","Groups numbers into histogram bins"],["\"aggregate\": \"count\"","Counts rows (no field needed)"],["\"timeUnit\": \"month\"","Collapses all years onto 12 months"],["\"timeUnit\": \"yearmonth\"","Keeps each year-month separate"],["\"calculate\" transform","Adds a computed field from datum"],["\"data\": {\"url\": ...}","Loads a CSV/JSON file"],["\"type\": \"temporal\"","Field holds dates/times"],["color on a bar mark","Bars stack automatically"],["\"column\" channel","Small multiples (facets)"]]});
add({id:"dv-layouts", track:"dataviz", L:"D3 Layouts & Maps", title:"Layout → what it gives you", type:"match", pick:5,
 how:"Match each D3 layout/helper to its output or role.", pairs:[["d3.pie()","startAngle / endAngle per slice"],["d3.arc()","SVG path for a slice or ring"],["d3.chord()","Chords + groups from an n×n matrix"],["d3.ribbon()","Path for the inner chord bands"],["d3.tree()","x, y for each node"],["d3.treemap()","x0, y0, x1, y1 rectangles"],["d3.stratify()","Tree from CSV rows with parent ids"],["d3.geoPath()","SVG path from GeoJSON"],["d3.forceManyBody()","Repulsion (−30 by default)"],["d3.forceLink()","Spring-like pull along edges"]]});
add({id:"dv-fc", track:"dataviz", L:"17 – Views", title:"Focus + context technique → example", type:"match",
 how:"Match each technique to an example.", pairs:[["Elision","SpaceTree collapses non-focus subtrees"],["Superimpose","Magic lens over part of a map"],["Distort","Fisheye / hyperbolic tree"],["Degree of interest","Furnas: detail nearby, landmarks far away"]]});
add({id:"dv-glayout", track:"dataviz", L:"21 – Trees & Graphs", title:"Graph layout → best fit", type:"match",
 how:"Match each layout to the data it suits.", pairs:[["Reingold–Tilford","Trees (tidy, no crossings)"],["Sugiyama","DAGs with a top-down order"],["Force-directed","Small, sparse general graphs"],["Adjacency matrix","Large, dense graphs"],["Treemap","Hierarchies where size matters"]]});
add({id:"dv-dr", track:"dataviz", L:"19 – Aggregation", title:"Dimensionality reduction methods", type:"match",
 how:"Match each method to its idea.", pairs:[["PCA","Orthogonal directions of max variance"],["LDA","Uses labels to separate classes"],["MDS","Preserves pairwise distances"],["Isomap","Preserves geodesic distances"],["t-SNE","Local neighborhoods; sizes mean nothing"],["UMAP","Faster, keeps more global layout"]]});
add({id:"dv-pitfall", track:"dataviz", L:"19 – Aggregation", title:"Pitfall → example", type:"match",
 how:"Match each pitfall to an example.", pairs:[["Simpson's paradox","Berkeley admissions reverse when pooled"],["Ecological fallacy","Country-level smoking ↔ longer life"],["MAUP","Redrawn districts change the map's story"],["Anscombe's quartet","Same stats, very different plots"]]});
add({id:"dv-election", track:"dataviz", L:"Activity – Election Maps (Determine the Task)", title:"Election map → what it shows", type:"match", pick:5,
 how:"Match each 2016 map to what it really encodes.", pairs:[["Counties solid red/blue by winner","Land area won"],["Counties shaded more D ↔ more R","Vote margin (diverging)"],["Circles ∝ votes per county","Where the votes are"],["1 dot = 1 vote","Where voters live and how mixed"],["States + 232/306 bar","Electoral outcome"],["Hex grid sized by electoral votes","Cartogram of electoral votes"]]});
add({id:"dv-blackhat", track:"dataviz", L:"Activity – White Hat / Black Hat", title:"Black hat trick → mechanism", type:"match", pick:5,
 how:"Match each misleading chart to its mechanism.", pairs:[["Y-axis starts at 9.5% to exaggerate a change","Axis baseline"],["Only 1998–2012 shown to hide warming","Time window"],["Total CO₂ instead of per person","Totals vs. rates"],["Two unrelated lines scaled to overlap","Dual axes"],["Very wide, short line chart","Aspect ratio"],["Revenue bars rise from −10%","Bar baseline not at 0"],["0 at the top of the y-axis","Inverted axis"]]});
add({id:"dv-evalm", track:"dataviz", L:"15 – Tasks, Design & Evaluation", title:"Evaluation method → description", type:"match", pick:5,
 how:"Match each method to what happens.", pairs:[["Wizard of Oz","A person secretly plays the system"],["Heuristic evaluation","Experts check against guidelines"],["Think-aloud","Users say what they're thinking"],["Controlled experiment","Lab test with fixed conditions"],["Field observation","Watch real use in context"],["Log analysis","Study recorded interaction data"]]});

// ===================== VIZ: FILL (typed) =====================
add({id:"dv-fill-d3", track:"dataviz", L:"D3 & Vega-Lite", title:"Complete the D3 code", type:"fill", pick:6,
 how:"Type the missing word (no quotes or dots needed).", items:[
 {q:"d3.______(\".bar\") selects ALL elements with class bar.", a:["selectAll"]},
 {q:"d3.______(\"#chart\") selects the FIRST element with id chart.", a:["select"]},
 {q:"rects.data(data).______(\"rect\") creates, updates and removes in one call.", a:["join"]},
 {q:"rects.data(data).enter().______(\"rect\") creates the new elements.", a:["append"]},
 {q:"rects.data(data).exit().______() deletes leftover elements.", a:["remove"]},
 {q:"d3.scaleLinear().______([0, 100]).range([0, 500]) — the input values.", a:["domain"]},
 {q:"d3.scaleLinear().domain([0, 100]).______([0, 500]) — the output pixels.", a:["range"]},
 {q:"x.______(250) turns a pixel back into a data value.", a:["invert"]},
 {q:"In .attr(\"y\", (d, i) => i * 30), i is the element's ______.", a:["index"]},
 {q:"svg.append(\"g\").______(d3.axisBottom(x)) draws the axis.", a:["call"]},
 {q:"The <g> is moved with .attr(\"transform\", \"______(0, 300)\").", a:["translate"]},
 {q:"For bar widths on a band scale use x.______().", a:["bandwidth"]},
 {q:"selection.______().duration(500) animates the next attr changes.", a:["transition"]},
 {q:".data(data, d => d.name) — the second argument is the ______ function.", a:["key"]},
 {q:"button.______(\"click\", handler) attaches an event listener.", a:["on"]},
 {q:"d3.______(data) returns the largest value (for the domain).", a:["max"]},
 {q:"A line chart's path comes from a d3.______() generator.", a:["line"]}]});
add({id:"dv-fill-vl", track:"dataviz", L:"D3 & Vega-Lite", title:"Complete the Vega-Lite spec", type:"fill", pick:6,
 how:"Type the missing word.", items:[
 {q:"Every Vega-Lite spec needs data, ______ and encoding.", a:["mark"]},
 {q:"\"type\": \"______\" for a field of dates.", a:["temporal"]},
 {q:"\"type\": \"______\" for unordered categories like country.", a:["nominal"]},
 {q:"\"type\": \"______\" for ordered categories like S/M/L.", a:["ordinal"]},
 {q:"\"type\": \"______\" for numbers like price.", a:["quantitative"]},
 {q:"Histogram: x: {\"field\": \"rating\", \"______\": true}", a:["bin"]},
 {q:"y: {\"______\": \"count\"} counts rows.", a:["aggregate"]},
 {q:"\"timeUnit\": \"______\" keeps each year's months apart.", a:["yearmonth"]},
 {q:"{\"______\": \"datum.a - datum.b\", \"as\": \"diff\"} adds a field.", a:["calculate"]},
 {q:"Inline rows go in data.______; a file goes in data.url.", a:["values"]},
 {q:"\"mark\": \"______\" for a scatterplot.", a:["point","circle"]},
 {q:"vega______(\"#vis\", spec) renders the chart on a page.", a:["Embed","embed"]}]});
add({id:"dv-fill-terms", track:"dataviz", L:"Midterm Review", title:"Name the concept", type:"fill", pick:6,
 how:"Type the term (one or two words).", items:[
 {q:"The same gray looks different on light and dark backgrounds: simultaneous ______.", a:["contrast"]},
 {q:"Show all the data and only the data: the ______ principle.", a:["expressiveness"]},
 {q:"Best channel for the most important attribute: the ______ principle.", a:["effectiveness"]},
 {q:"Color space that is perceptually linear: CIE ______.", a:["lab"]},
 {q:"Size of effect in graphic ÷ size of effect in data: lie ______.", a:["factor"]},
 {q:"Same encoding, different subsets side by side: small ______.", a:["multiples"]},
 {q:"Strongest Gestalt grouping cue from midterm Q2: ______.", a:["enclosure"]},
 {q:"Midterm key: dates are ______ attributes.", a:["quantitative"]},
 {q:"Map where area is resized by votes, not land: a ______.", a:["cartogram"]},
 {q:"Speeding up force layouts to O(n log n): Barnes–______.", a:["hut"]},
 {q:"Brushing in one view filters the others: brushing and ______.", a:["linking"]},
 {q:"A trend in every group reverses when pooled: ______'s paradox.", a:["simpson","simpsons"]}]});

// ===================== VIZ: COMPUTE (generated) =====================
const lin = (d0, d1, r0, r1, x) => r0 + (x - d0) / (d1 - d0) * (r1 - r0);
add({id:"dv-gen-linear", track:"dataviz", L:"D3 & Vega-Lite", title:"Calculate: linear scale", type:"compute", endless:true,
 how:"Fresh numbers every time — just like midterm Q7.", gen(){
  const d1 = pick([10, 20, 50, 100, 200, 1000]), rr = pick([[0,500],[300,0],[50,450],[0,800],[400,0],[100,600],[500,100]]);
  const t1 = pick([0.1,0.2,0.25,0.4,0.5,0.6,0.75,0.8,0.9]), t2 = pick([1.25,1.5,-0.25,1.2,-0.1]);
  const clamp = Math.random() < 0.35, x1 = t1*d1, x2 = t2*d1;
  const y1 = lin(0,d1,rr[0],rr[1],x1); let y2 = lin(0,d1,rr[0],rr[1],x2);
  const y2c = clamp ? Math.min(Math.max(y2, Math.min(...rr)), Math.max(...rr)) : y2;
  const yi = pick([0.3,0.5,0.7]) * (rr[1]-rr[0]) + rr[0], xi = (yi - rr[0]) / (rr[1]-rr[0]) * d1;
  return {html:`<pre>const x = d3.scaleLinear()\n  .domain([0, ${d1}])\n  .range([${rr[0]}, ${rr[1]}])${clamp?"\n  .clamp(true)":""};</pre>`,
   fields:[{label:`x(${fmt(x1)})`, ans:y1},{label:`x(${fmt(x2)})`, ans:y2c},{label:`x.invert(${fmt(yi)})`, ans:xi}],
   explain:`Formula: y = r0 + (x − d0)/(d1 − d0) · (r1 − r0).<br>x(${fmt(x1)}): ${fmt(x1)}/${d1} = ${fmt(t1)} → ${rr[0]} + ${fmt(t1)}·(${rr[1]} − ${rr[0]}) = <b>${fmt(y1)}</b>.<br>x(${fmt(x2)}): ${fmt(x2)}/${d1} = ${fmt(t2)} → ${fmt(y2)}${clamp?` → clamped into [${Math.min(...rr)}, ${Math.max(...rr)}] = <b>${fmt(y2c)}</b>`:" (outside the domain, so it extrapolates: <b>"+fmt(y2)+"</b>)"}.<br>invert(${fmt(yi)}): (${fmt(yi)} − ${rr[0]})/(${rr[1]} − ${rr[0]}) · ${d1} = <b>${fmt(xi)}</b>.`};
 }});
add({id:"dv-gen-piece", track:"dataviz", L:"D3 & Vega-Lite", title:"Calculate: piecewise scale", type:"compute", endless:true,
 how:"Find the segment, then interpolate inside it.", gen(){
  const step = pick([10, 20, 50]), dom = [0, step, 2*step, 3*step];
  const ran = [0]; for (let i = 0; i < 3; i++) ran.push(ran[i] + pick([20,40,50,100,120,200]));
  const qs = sample([0,1,2], 2).map(s => ({s, t: pick([0.25,0.5,0.75])}));
  const fields = qs.map(({s,t}) => { const x = dom[s] + t*step; return {label:`y(${fmt(x)})`, ans: lin(dom[s],dom[s+1],ran[s],ran[s+1],x), s, t, x}; });
  return {html:`<pre>const y = d3.scaleLinear()\n  .domain(${arr(dom)})\n  .range(${arr(ran)});</pre>`, fields,
   explain: fields.map(f => `y(${fmt(f.x)}): between ${dom[f.s]}→${ran[f.s]} and ${dom[f.s+1]}→${ran[f.s+1]}, ${fmt(f.t*100)}% of the way → ${ran[f.s]} + ${fmt(f.t)}·${ran[f.s+1]-ran[f.s]} = <b>${fmt(f.ans)}</b>`).join("<br>")};
 }});
add({id:"dv-gen-ordinal", track:"dataviz", L:"D3 & Vega-Lite", title:"Calculate: ordinal scale", type:"compute", endless:true,
 how:"i-th domain value → i-th range value. Watch for .unknown() and a range shorter than the domain.", gen(){
  const words = sample(["new","review","approved","draft","sent","paid","late","open","closed","hold"], R(3,4));
  const colors = sample(["purple","gold","teal","red","blue","green","orange","pink"], R(words.length-1, words.length));
  const unk = Math.random() < 0.5 ? pick(["gray","black","white"]) : null;
  const other = pick(["pending","lost","error","unknown"]);
  const qi = R(0, words.length-1), q2 = words.length - 1;
  const get = i => colors[i % colors.length];
  const ansUnk = unk || colors[words.length % colors.length];
  return {html:`<pre>const color = d3.scaleOrdinal()\n  .domain(${sarr(words)})\n  .range(${sarr(colors)})${unk?`\n  .unknown("${unk}")`:""};</pre>`,
   fields:[{label:`color("${words[qi]}")`, ans:get(qi), text:true},{label:`color("${words[q2]}")`, ans:get(q2), text:true},{label:`color("${other}")`, ans:ansUnk, text:true}],
   explain:`"${words[qi]}" is item ${qi} → range[${qi}${qi>=colors.length?` % ${colors.length}`:""}] = <b>${get(qi)}</b>.<br>"${words[q2]}" is item ${q2} → <b>${get(q2)}</b>${q2>=colors.length?" (the range is shorter, so it cycles back to the start)":""}.<br>"${other}" isn't in the domain → ${unk?`.unknown gives <b>${unk}</b>`:`no .unknown(), so D3 adds it as item ${words.length} → range[${words.length} % ${colors.length}] = <b>${ansUnk}</b>`}.`};
 }});
add({id:"dv-gen-band", track:"dataviz", L:"D3 & Vega-Lite", title:"Calculate: band scale", type:"compute", endless:true,
 how:"step = width ÷ (n + padding) · bandwidth = step·(1 − padding) · first band starts at step·padding.", gen(){
  const n = R(3,5), p = pick([0, 0, 0.2, 0.5]), step = pick([50, 100]), W = step*(n+p);
  const names = sample(["A","B","C","D","E","F"], n), k = R(1, n-1);
  const bw = step*(1-p), xk = step*p + k*step;
  return {html:`<pre>const x = d3.scaleBand()\n  .domain(${sarr(names)})\n  .range([0, ${fmt(W)}])${p?`\n  .padding(${p})`:""};</pre>`,
   fields:[{label:"x.bandwidth()", ans:bw},{label:`x("${names[k]}")`, ans:xk}],
   explain:`step = ${fmt(W)} ÷ (${n} + ${p}) = ${step}. bandwidth = ${step}·(1 − ${p}) = <b>${fmt(bw)}</b>. Bands start at ${step}·${p} = ${fmt(step*p)}; "${names[k]}" is index ${k} → ${fmt(step*p)} + ${k}·${step} = <b>${fmt(xk)}</b>.${p?"":" (With no padding: bandwidth = width ÷ n.)"}`};
 }});
add({id:"dv-gen-join", track:"dataviz", L:"D3 & Vega-Lite", title:"Calculate: enter / update / exit", type:"compute", endless:true,
 how:"Like midterm Q6. No key → match by index. With a key → match by key.", gen(){
  if (Math.random() < 0.6) {
   const n = R(0,6), m = R(1,7), data = Array.from({length:m}, () => R(1,9));
   return {html:`<p>The SVG already has <b>${n}</b> &lt;rect&gt; element${n===1?"":"s"}.</p><pre>svg.selectAll("rect").data(${arr(data)})</pre>`,
    fields:[{label:"update", ans:Math.min(n,m)},{label:"enter", ans:Math.max(0,m-n)},{label:"exit", ans:Math.max(0,n-m)}],
    explain:`No key function → matched by index. update = min(${n}, ${m}) = <b>${Math.min(n,m)}</b>, enter = ${m} − ${n} = <b>${Math.max(0,m-n)}</b>${m<n?" → 0":""}, exit = ${n} − ${m} = <b>${Math.max(0,n-m)}</b>${n<m?" → 0":""}.`};
  }
  const pool = ["a","b","c","d","e","f","g"], old = sample(pool, R(2,4)).sort(), nu = sample(pool, R(2,5)).sort();
  const up = nu.filter(x => old.includes(x)), en = nu.filter(x => !old.includes(x)), ex = old.filter(x => !nu.includes(x));
  return {html:`<p>Rects are currently bound to ${sarr(old)} with key <code>d => d</code>.</p><pre>rects.data(${sarr(nu)}, d => d)</pre>`,
   fields:[{label:"update", ans:up.length},{label:"enter", ans:en.length},{label:"exit", ans:ex.length}],
   explain:`With a key, match by key. update = in both {${up.join(", ")||"none"}} = <b>${up.length}</b>; enter = only new {${en.join(", ")||"none"}} = <b>${en.length}</b>; exit = only old {${ex.join(", ")||"none"}} = <b>${ex.length}</b>.`};
 }});
add({id:"dv-gen-bin", track:"dataviz", L:"19 – Aggregation", title:"Calculate: histogram bins", type:"compute", endless:true,
 how:"bin = floor(k·(x − min)/(max − min)); the max goes in the last bin (k − 1).", gen(){
  const min = pick([0, 2, 10]), k = R(3,5), span = k * pick([2, 4, 5, 10]), max = min + span;
  const xs = [min + R(1, span-1) + pick([0, 0.5]), max];
  const b = x => Math.min(k-1, Math.floor(k*(x-min)/(max-min)));
  return {html:`<p>Values range from <b>${min}</b> to <b>${max}</b>, with <b>k = ${k}</b> bins.</p>`,
   fields:xs.map(x => ({label:`bin of x = ${fmt(x)}`, ans:b(x)})).concat([{label:"bin width", ans:span/k}]),
   explain:xs.map(x => `x = ${fmt(x)}: floor(${k}·(${fmt(x)} − ${min})/${span}) = floor(${fmt(k*(x-min)/span)}) = ${Math.floor(k*(x-min)/span)}${x===max?` → it's the max, so it goes in the last bin, <b>${k-1}</b>`:` → <b>${b(x)}</b>`}`).join("<br>")+`<br>Width = ${span}/${k} = <b>${fmt(span/k)}</b>.`};
 }});
add({id:"dv-gen-filter", track:"dataviz", L:"18 – Filtering", title:"Calculate: AND vs OR filters", type:"compute", endless:true,
 how:"Count the rows that pass. AND across widgets, OR within a widget.", gen(){
  const titles = ["Jaws","Raiders","Ghostbusters","Die Hard","Groundhog Day","Speed","Titanic","The Matrix"], genres = ["Action","Comedy","Drama","Thriller"];
  const rows = titles.map(t => ({t, y: R(1975, 2005), g: pick(genres)}));
  const y1 = pick([1980, 1985, 1990]), y2 = y1 + pick([5, 10, 15]), g = pick(genres);
  const inY = r => r.y >= y1 && r.y <= y2, inG = r => r.g === g;
  const and = rows.filter(r => inY(r) && inG(r)).length, or = rows.filter(r => inY(r) || inG(r)).length;
  return {html:`<table class="kt">${rows.map(r=>`<tr><td>${r.t}</td><td>${r.y}</td><td>${r.g}</td></tr>`).join("")}</table><p>Filter A: year in [${y1}, ${y2}] · Filter B: genre = ${g}</p>`,
   fields:[{label:"A AND B", ans:and},{label:"A OR B", ans:or}],
   explain:`In range: ${rows.filter(inY).map(r=>r.t).join(", ")||"none"}. ${g}: ${rows.filter(inG).map(r=>r.t).join(", ")||"none"}. Both = <b>${and}</b>; either = <b>${or}</b>.`};
 }});
add({id:"dv-gen-graph", track:"dataviz", L:"21 – Trees & Graphs", title:"Calculate: degree & adjacency", type:"compute", endless:true,
 how:"Undirected graph: each edge counts once for each end, and twice in the adjacency matrix.", gen(){
  const nodes = [1,2,3,4,5], all = []; for (let i=1;i<=5;i++) for (let j=i+1;j<=5;j++) all.push([i,j]);
  const E = sample(all, R(4,7)), v = R(1,5), deg = E.filter(e => e.includes(v)).length;
  return {html:`<p>V = {1, 2, 3, 4, 5}<br>E = {${E.map(e=>`(${e[0]},${e[1]})`).join(", ")}}</p>`,
   fields:[{label:`degree of node ${v}`, ans:deg},{label:"nonzero entries in the adjacency matrix", ans:2*E.length}],
   explain:`Edges touching ${v}: ${E.filter(e=>e.includes(v)).map(e=>`(${e})`).join(", ")||"none"} → <b>${deg}</b>. Undirected: ${E.length} edges × 2 = <b>${2*E.length}</b>.`};
 }});
add({id:"dv-gen-force", track:"dataviz", L:"21 – Trees & Graphs", title:"Calculate: force-directed forces", type:"compute", endless:true,
 how:"Repulsion f = C·m₁m₂/d² (all pairs). Spring f = C·(d − L) (edges only). Fractions like 1/4 are fine.", gen(){
  const k = pick([2,3,4]), C = pick([0.5, 1, 2]), L = pick([10, 20, 30]), d = L + pick([-5, 5, 10, 20]);
  return {html:`<p>(a) Two nodes move from distance d to <b>${k}d</b>. Repulsion becomes what fraction of before?<br>(b) Spring with C = ${C}, rest length L = ${L}, current length d = ${d}. Force?</p>`,
   fields:[{label:"(a) fraction", ans:1/(k*k)},{label:"(b) force", ans:C*(d-L)}],
   explain:`(a) Inverse square: 1/${k}² = <b>1/${k*k}</b>. (b) ${C}·(${d} − ${L}) = <b>${fmt(C*(d-L))}</b>${d<L?" (negative → pushes apart, back toward L)":""}.`};
 }});
add({id:"dv-gen-sturges", track:"dataviz", L:"19 – Aggregation", title:"Calculate: Sturges' rule", type:"compute", endless:true,
 how:"k = log₂(n) + 1.", gen(){ const e = R(4,10), n = 2**e; return {html:`<p>n = ${n} values.</p>`, fields:[{label:"bins k", ans:e+1}], explain:`log₂(${n}) = ${e}, +1 = <b>${e+1}</b>.`}; }});

// ===================== JAPANESE FINAL =====================
add({id:"jf-keigo-kind", track:"jp-final", L:"Quartet I Grammar Check", title:"尊敬語 or 謙譲語?", type:"classify", pick:8,
 how:"尊敬語 raises the other person's action; 謙譲語 lowers your own.",
 cats:["尊敬語","謙譲語"], items:[["いらっしゃる",0],["おっしゃる",0],["ごらんになる",0],["めしあがる",0],["なさる",0],["ごぞんじだ",0],["くださる",0],["お待ちになる",0],["おかけになる",0],["お会いになる",0],
 ["まいる",1],["もうす",1],["はいけんする",1],["いただく",1],["いたす",1],["ぞんじている",1],["さしあげる",1],["おめにかかる",1],["うかがう",1],["お持ちします",1],["おる",1]]});
add({id:"jf-who", track:"jp-final", L:"Quartet I Exam Review", title:"Who does the action?", type:"classify", pick:7,
 how:"Does the speaker (私) do the underlined action, or the other person?",
 cats:["私 (speaker)","相手 (other person)"], items:[
 ["先生に推薦していただいた → 推薦する",1],["先生が本を貸してくださった → 貸す",1],["先生に本をお貸しした → 貸す",0],["名前を書かせていただきます → 書く",0],
 ["気に入っていただけたらうれしいです → 気に入る",1],["奥様によろしくお伝えください → 伝える",1],["教えていただけないでしょうか → 教える",1],["お持ちしましょうか → 持つ",0],
 ["駅まで送ってもらった → 送る",1],["友達に教えてあげた → 教える",0],["母に野菜を食べさせられた → 食べる",0],["弟に部屋を掃除させた → 掃除する",1]]});
add({id:"jf-sonkei", track:"jp-final", L:"Quartet I Grammar Check", title:"Plain → 尊敬語", type:"match", pick:6,
 how:"Match each verb to its special honorific form.", pairs:[["いる・行く・来る","いらっしゃる"],["言う","おっしゃる"],["見る","ごらんになる"],["食べる・飲む","めしあがる"],["する","なさる"],["知っている","ごぞんじだ"],["くれる","くださる"],["寝る","おやすみになる"]]});
add({id:"jf-kenjo", track:"jp-final", L:"Quartet I Grammar Check", title:"Plain → 謙譲語", type:"match", pick:6,
 how:"Match each verb to its humble form.", pairs:[["行く・来る","まいる"],["言う","もうす"],["見る","はいけんする"],["食べる・もらう","いただく"],["する","いたす"],["会う","おめにかかる"],["聞く・訪ねる","うかがう"],["あげる","さしあげる"],["いる","おる"],["知っている","ぞんじている"]]});
add({id:"jf-l3mean", track:"jp-final", L:"Quartet I L3", title:"L3 expression → meaning", type:"match", pick:6,
 how:"Match each L3 pattern to its meaning.", pairs:[["～うちに","while ~ (before it's too late)"],["何と言っても","undeniably; no matter what"],["Nにとって","from N's perspective"],["Nとして","as N (role)"],["～ため(に)","because of (formal)"],["Nによって","depending on N"],["～べきだ","should (general opinion)"],["～からといって","just because ~"],["～とは限らない","not always the case"],["Vるのに","for the purpose of"]]});
add({id:"jf-fill-keigo", track:"jp-final", L:"Quartet I Grammar Check", title:"Type the keigo (ひらがな)", type:"fill", pick:6,
 how:"Type in hiragana, like the test asks. Plain dictionary form is fine.", items:[
 {q:"見る（尊敬語）", a:["ごらんになる"]},{q:"見る（謙譲語）", a:["はいけんする"]},{q:"言う（尊敬語）", a:["おっしゃる"]},{q:"言う（謙譲語）", a:["もうす","もうしあげる"]},
 {q:"行く（尊敬語）", a:["いらっしゃる","おいでになる"]},{q:"行く（謙譲語）", a:["まいる","うかがう"]},{q:"食べる（尊敬語）", a:["めしあがる"]},{q:"もらう（謙譲語）", a:["いただく"]},
 {q:"する（尊敬語）", a:["なさる"]},{q:"する（謙譲語）", a:["いたす"]},{q:"会う（謙譲語）", a:["おめにかかる"]},{q:"知っている（尊敬語）", a:["ごぞんじだ","ごぞんじ"]},
 {q:"いる（謙譲語）", a:["おる"]},{q:"あげる（謙譲語）", a:["さしあげる"]},{q:"くれる（尊敬語）", a:["くださる"]},{q:"です（丁寧・謙譲）", a:["でございます"]}]});
add({id:"jf-fill-l3", track:"jp-final", L:"Quartet I L3", title:"Fill in the L3 grammar", type:"fill", pick:6,
 how:"Type the missing words (hiragana is fine).", items:[
 {q:"暗くならない（　　　）、家に帰ろう。", a:["うちに"]},
 {q:"家族と過ごす時間は、私（　　　）一番大切なものです。", a:["にとって"]},
 {q:"彼は翻訳家（　　　）働いています。", a:["として"]},
 {q:"台風の（　　）、電車が遅れております。", a:["ため","ために"]},
 {q:"文化や習慣は国（　　　）異なる。", a:["によって"]},
 {q:"困っている人がいたら、助ける（　　）だと思います。", a:["べき"]},
 {q:"日本に住んでいた（　　　　）、日本語が話せるとは限らない。", a:["からといって","からって"]},
 {q:"高いレストランの料理がおいしい（　　　　　）。", a:["とはかぎらない","とは限らない"]},
 {q:"東京駅まで行く（　　）電車でどれぐらいかかる？", a:["のに"]},
 {q:"春の楽しみといえば、（　　　　　）お花見だろう。", a:["なんといっても","何と言っても"]}]});
add({id:"jf-order", track:"jp-final", L:"Quartet I L3", title:"Build the sentence", type:"order", sentence:true,
 how:"Tap the pieces in the right order (textbook order).", sets:[
 ["日本に","いる","うちに","友達を","作りたい"],
 ["私にとって","一番","大切なのは","家族です"],
 ["日本に","住んでいたからといって","日本語が","話せるとは","限らない"],
 ["このカードは","本を","借りるのに","必要です"],
 ["文化や","習慣は","国によって","異なる"],
 ["暗く","ならない","うちに","家に","帰ろう"],
 ["彼は","翻訳家として","働いています"],
 ["何と言っても","京都が","一番","歴史的な町だと","思う"]]});
add({id:"jf-styles", track:"jp-final", L:"Quartet I Exam Review", title:"Casual or です・ます?", type:"classify", pick:6,
 how:"Which style is each ending? (Use です・ます in the 作文 and emails.)",
 cats:["です・ます","Casual (だ)"], items:[["はじめまして。トフィクです。",0],["日本語はまだ難しいですが、楽しいです。",0],["よろしくお願いいたします。",0],["先生にお会いできるのを楽しみにしています。",0],
 ["始めた、トフィクだ。",1],["日本語は難しいけど、楽しい。",1],["見てくれ。",1],["いっしょに行かない？",1]]});
window.DRILLS = D;
})();
