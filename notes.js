// Study notes, readings and writing prompts for the Learn tab. Written by Claude from the user's lecture slides,
// graded midterm, Quartet I textbook pages and past chapter tests.
window.NOTES = {
dataviz: [
{t:"01 · Why visualize", h:`<ul>
<li><b>Goals:</b> record information · analyze/explore · <b>confirm</b> a hypothesis · <b>communicate</b> to others · enjoy.</li>
<li>Vis works because it moves work from memory to the eyes (external memory) and uses fast pre-attentive perception.</li>
<li>Anscombe-type lesson: summary stats can hide very different data — <b>always plot it</b>.</li></ul>`},
{t:"03 · Perception & Gestalt", h:`<ul>
<li>Eye: sharp only in the <b>fovea</b>; we jump around with <b>saccades</b>. We judge <b>relatively</b> (edges, contrast), not absolutely.</li>
<li><b>Simultaneous contrast:</b> the same gray looks lighter on dark and darker on light → equal map cells look different.</li>
<li><b>Pre-attentive / popout:</b> one feature (color, size, orientation…) found instantly; <b>conjunctions</b> (red AND circle) are not pre-attentive.</li>
<li><b>Gestalt:</b> similarity, proximity, connection, continuity, closure, figure/ground, common fate.</li>
<li>Strength (midterm Q2): <b>enclosure &gt; connection &gt; similarity</b> (proximity also beats similarity).</li></ul>`},
{t:"04 · Color", h:`<ul>
<li><b>RGB</b> = computers/screens (additive) · <b>CMYK</b> = printers (subtractive) · <b>HSV/HSL</b> = most intuitive to humans · <b>CIE LAB</b> = perceptually linear (equal distance ≈ equal perceived difference).</li>
<li><b>Hue</b> → categorical (no order). <b>Luminance/saturation</b> → ordered data.</li>
<li>Colormaps: categorical vs ordered; <b>sequential</b> (one direction) vs <b>diverging</b> (meaningful midpoint, two hues meeting at a neutral); segmented (steps) vs continuous; <b>univariate</b> (1 data variable) vs <b>bivariate</b> (2 variables, e.g., a 2-D color grid). Hue count ≠ number of variables.</li>
<li>Rainbow maps: not perceptually ordered, false boundaries.</li>
<li><b>Colorblindness</b> (red–green most common): use ColorBrewer colorblind-safe palettes, redundant cues (labels/shapes/patterns), test in grayscale. <b>Low vision</b>: high contrast, big fonts, allow zoom/SVG.</li>
<li>"Get it right in black and white" — Maureen Stone.</li></ul>`},
{t:"07 · Data abstraction", h:`<ul>
<li>What–Why–How framework. Dataset types: <b>tables</b>, <b>networks/trees</b>, <b>fields</b> (continuous grids), <b>geometry</b>.</li>
<li>Attribute types: <b>categorical</b> (nominal; =, ≠) · <b>ordinal</b> (order, no real distances) · <b>quantitative</b> (arithmetic works).</li>
<li>Midterm Q8: IDs → categorical; priority / container size → ordinal; <b>dates → quantitative</b>; margin → quantitative.</li>
<li>Ordering direction: sequential, diverging, cyclic.</li>
<li><b>Derived attributes</b>: computed from originals (e.g., temperature → hot/warm/cold). Data model vs conceptual model.</li></ul>`},
{t:"09 · Marks & channels", h:`<ul>
<li><b>Marks</b> = geometric primitives: points (0D), lines (1D), areas (2D). Midterm key counted <b>bars as 2D</b> marks with the length channel. Varying a point's size doesn't make it 2D.</li>
<li><b>Channels</b> control appearance. Magnitude ranking (best→worst): position on common scale &gt; position unaligned &gt; length &gt; angle/tilt &gt; <b>area</b> &gt; depth &gt; <b>color luminance/saturation</b> &gt; curvature &gt; volume.</li>
<li>Identity ranking: spatial region &gt; color hue &gt; motion &gt; shape.</li>
<li><b>Expressiveness</b>: show all the data and only the data (match channel type to attribute type). <b>Effectiveness</b>: most important attribute → most effective channel.</li>
<li>Discriminability, <b>separable vs integral</b> channels (position+hue separable; width+height integral), popout.</li>
<li>3D: occlusion, perspective distortion — avoid unless justified. Animation: good for storytelling/transitions, bad for comparing many changes (use small multiples).</li></ul>`},
{t:"11 · Design & integrity", h:`<ul>
<li><b>Lie factor</b> = size of effect in graphic ÷ size of effect in data (should be ≈1).</li>
<li><b>Data-ink ratio</b> = data-ink ÷ total ink (Tufte: maximize). <b>Chart junk</b>: decoration — sometimes helps memorability (it depends).</li>
<li>Data density, small multiples, graphical excellence.</li>
<li>Misleading: truncated axes on bars, dual-axis charts, insufficient context, area-for-1D scaling.</li></ul>`},
{t:"12 · Tasks & interaction", h:`<ul>
<li>Actions: <b>analyze</b> (consume: discover / present / enjoy; produce: annotate / record / derive) → <b>search</b> → <b>query</b>.</li>
<li>Search: target known? location known? <b>lookup</b> (both known) · <b>locate</b> (target known) · <b>browse</b> (location known) · <b>explore</b> (neither).</li>
<li>Query: <b>identify</b> (one) · <b>compare</b> (some) · <b>summarize</b> (all).</li>
<li>Interaction: change over time, rearrange, select & highlight, link, filter, navigate (pan/zoom/rotate; geometric vs <b>semantic zoom</b>).</li></ul>`},
{t:"D3 essentials", h:`<ul>
<li><code>d3.select(sel)</code> → <b>first</b> match; <code>d3.selectAll(sel)</code> → <b>all</b>. <code>#id</code>, <code>.class</code>, <code>tag</code>.</li>
<li>Data join (no key): n elements, m data → <b>update = min(n,m)</b>, <b>enter = m−n</b> (if more data), <b>exit = n−m</b> (if more elements). With a key function, match by key.</li>
<li><code>.enter().append("rect")</code> creates; <code>.exit().remove()</code> deletes; <code>.join()</code> does both.</li>
<li><b>scaleLinear</b>: y = r0 + (x−d0)/(d1−d0)·(r1−r0). Extrapolates outside the domain unless <code>.clamp(true)</code>. Example: domain [0,100] range [300,0]: x(25)=225, x(125)=−75.</li>
<li>Piecewise: domain [0,10,20,30] → range [0,100,120,220]: find the segment, interpolate. y(15)=110, y(25)=170.</li>
<li><b>scaleOrdinal</b>: i-th domain value → i-th range value; <code>.unknown(v)</code> for missing values (otherwise it adds them and cycles the range). <b>scaleBand</b> gives <code>.bandwidth()</code> for bars. <code>.invert()</code> maps range → domain.</li>
<li>SVG y grows downward → use <code>range([height, 0])</code>.</li>
<li>Bars: <code>.domain([0, d3.max(data)])</code> (start at 0). Diverging color: <code>scaleLinear().domain([min,0,max]).range(["darkred","lightgray","steelblue"])</code>. <code>.nice()</code> rounds the domain.</li>
<li>Axes: <code>svg.append("g").attr("transform","translate(…)").call(d3.axisBottom(x))</code>. Transitions: <code>.transition().duration(ms)</code>. Lines: <code>d3.line().x(…).y(…)</code> → path "d". Key function <code>.data(data, d => d.id)</code> = object constancy. Groups: re-select children with select() to pass data down.</li></ul>`},
{t:"Vega-Lite essentials", h:`<ul>
<li>Spec = <b>data + mark + encoding</b>. Declarative (describe the chart) vs D3 imperative (write the steps).</li>
<li>Types: <b>nominal</b> (categories), <b>ordinal</b> (ordered), <b>quantitative</b> (numbers), <b>temporal</b> (dates).</li>
<li>Histogram: x with <code>"bin": true</code>, y <code>"aggregate": "count"</code>. Means: <code>"aggregate": "mean"</code>. Facets: <code>row</code>/<code>column</code>.</li>
<li>D3 (imperative primitives) → Vega (declarative, explicit scales/axes) → Vega-Lite (infers scales, axes, legends). <code>data.values</code> inline vs <code>data.url</code> file. <code>timeUnit: "month"</code> collapses years; <code>"yearmonth"</code> keeps them. <code>{"calculate": "datum.a - datum.b", "as": "c"}</code>. Color on bars → auto-stacked. Custom colors: <code>scale: {domain, range}</code>. <code>vegaEmbed("#vis", spec)</code>.</li></ul>`},
{t:"Class activities (what to remember)", h:`<ul>
<li><b>Minard (pre):</b> 6 variables — troop count = band <b>width</b>, lat/long = <b>position</b>, direction = <b>color</b> (tan advance, black retreat), temperature + dates on the line chart below. Shows where/how many died, not why.</li>
<li><b>Coffee menu (pre):</b> drink = categorical, size label = ordinal, ounces/price = quantitative; derived: price per oz (Q), cheapest-in-section (C). Tidy table: one row per drink × size.</li>
<li><b>Name That Channel (pre):</b> Internet Giants (rects/lines/text; position + color; company, rank, year). NYT birthplaces: 2D areas, hue = birthplace, height = share, x = year, panel position = state.</li>
<li><b>Election maps (post):</b> winner county map = land area, not votes · diverging county shading = margin · bubbles ∝ votes = where votes are · small multiples per candidate · dot density (1 dot = 1 vote) = where people live · state map + 232/306 bar = outcome · hex <b>cartogram</b> = electoral votes.</li>
<li><b>Design critique (post):</b> GDP donuts + faces = chart junk, total GDP not encoded · revenue bars from −10% make declines look like growth; 2021 YTD partial · Florida gun deaths = <b>inverted y-axis</b> · Nightingale rose = area per cause per month (disease dominates) · NYT young voters = arrow chart (good).</li>
<li><b>White/black hat (post):</b> all numbers true; mislead with axis baseline, time window, totals vs. rates, dual axes, aspect ratio, binning, comparison group, color, 3D/area, sort, title. Name the trick + the conclusion it pushes.</li></ul>`},
{t:"D3 layouts & maps", h:`<ul>
<li>Layouts transform data; generators draw. <b>d3.pie</b> → startAngle/endAngle/padAngle → <b>d3.arc</b>. <b>d3.chord</b>(n×n, m[i][j] = flow i→j) → groups with d3.arc, chords with <b>d3.ribbon</b>.</li>
<li>Hierarchy: <b>d3.hierarchy</b> (nested JSON) or <b>d3.stratify</b> (CSV with parent ids). <b>d3.tree</b> → x, y. <b>d3.treemap</b> → x0, y0, x1, y1 (call <b>root.sum</b> first, then sort).</li>
<li>Force: <b>forceLink</b> (springs, link distance), <b>forceManyBody</b> (−30 default = repel), <b>forceCenter</b>, <b>forceCollide</b> (no overlap), forceX/Y; fx/fy pin a node; updates on "tick"; alpha cools to stop. d3.json is async.</li>
<li>Maps: use only when position must be geographic. <b>GeoJSON</b> (lon/lat features) vs <b>TopoJSON</b> (shared arcs, ~80% smaller; topojson.feature → GeoJSON). <b>Projection</b> (geoAlbersUsa, geoMercator…) → <b>d3.geoPath</b>(projection). Points: projection([lon, lat]). Choropleth = join values to features by id/name.</li></ul>`},
{t:"15 · Tasks, design, evaluation", h:`<ul>
<li><b>Problem-driven</b> (design study, top-down from users) vs <b>technique-driven</b> (new algorithm, compare to others).</li>
<li><b>Nested model</b>: domain → data/task abstraction → encoding/interaction idiom → algorithm. Wrong problem / wrong abstraction / wrong idiom / slow algorithm.</li>
<li>Gene exercise: derive groups, compare, outliers → heatmap (or parallel coords); topology → node-link linked by highlighting. Not DR (hides raw data), not SPLOM (30 dims), not matrix/treemap for topology.</li>
<li>Wicked problems; "form follows function"; avoid <b>premature design commitment</b> — think broad: know → consider → propose → select.</li>
<li>Design methods: creativity workshops, <b>parallel prototyping</b>, Five Design-Sheets (1 brainstorm, 2–4 designs, 5 realization), paper prototyping, wireframes.</li>
<li>Evaluation: controlled experiment (high internal, low ecological validity) ↔ field study (high external). Quantitative vs qualitative; objective (time, errors) vs subjective (ratings). Heuristic eval, think-aloud, <b>Wizard of Oz</b>, eye tracking, insight-based, log analysis.</li>
<li>Lam 2011 scopes: pre-design, design, prototype, deployment, re-design.</li></ul>`},
{t:"16 · Critiquing (8 steps)", h:`<ol>
<li>Data &amp; tasks/intent</li><li>Marks &amp; channels</li><li>Effectiveness (best channel for key data?)</li><li>Expressiveness (all the data, only the data; is chart junk justified?)</li><li>Scales (bars from 0, log vs linear)</li><li>Context</li><li>Would derived data be better?</li><li>Other: no unjustified 3D, linear time, color/colorblind, Gestalt, popout, interaction, legends/labels</li></ol>
<p>Classic catch: scaling circles by <b>diameter</b> exaggerates (area grows with the square).</p>`},
{t:"17 · Views", h:`<ul>
<li>Multiple views trade display space for working memory ("eyes over memory").</li>
<li>Linked views: what to show (encoding same / <b>multiform</b>; data all / subset / none) + how to interact (<b>linked highlighting</b>, <b>shared navigation</b>).</li>
<li>Same encoding + different subsets = <b>small multiples</b>. Summary + zoomed = <b>overview + detail</b>.</li>
<li><b>Partition</b> into views by categorical attributes (SPLOM, trellis: panel vs partitioning variables, HiVE, treemap).</li>
<li><b>Layer</b>/superimpose in one view (overlays, glyphs, streamgraph, edge bundling).</li>
<li><b>Focus + context</b>: elision (SpaceTree), DOI (Furnas), superimpose (magic lens), distort (fisheye, hyperbolic). Distortion hurts relative spatial judgments.</li></ul>`},
{t:"18 · Filtering", h:`<ul>
<li><b>Filter</b> (remove), <b>de-emphasize</b> (grey out, keep context), <b>aggregate</b> (summarize).</li>
<li>Kinds: range, categorical, text, top-k, derived attribute, visual selection (brush).</li>
<li>Combine: <b>AND across widgets, OR within a widget</b>. AND only shrinks; OR only grows. Movie example: [1980–1995] AND Action = 3; OR = 6.</li>
<li>Crossfilter/brushing filters linked charts. <b>Latency</b> ≥500 ms → people explore less.</li>
<li>Attribute filtering: drop near-constant/redundant; rank-by-feature; <b>scagnostics</b>.</li>
<li>Scented widgets; say what's hidden ("54 of 392"). Filtering can manufacture false findings → explore on half, confirm on the other half.</li></ul>`},
{t:"19 · Aggregation", h:`<ul>
<li>Histogram bin: <b>bin = floor(k·(x−min)/(max−min))</b>; the max lands in bin k → put it in the last bin (k−1).</li>
<li>Bin width rules: Sturges k = log₂n + 1; Scott; Freedman–Diaconis — starting points only. <b>Offset</b> matters too. KDE: <b>bandwidth</b> ≈ bin width.</li>
<li>2D: overplotting → hexbins colored by count (log scale), 2D density contours. Not 3D bars.</li>
<li>Box plots can hide shapes → show points/violins. <b>SD</b> = spread of individuals; <b>SE/CI</b> = uncertainty of the mean.</li>
<li>Pearson = linear; Spearman = Pearson on ranks (monotonic); a ring gives r≈0. Residuals should look like noise.</li>
<li>k-means &amp; PCA: <b>standardize</b> first. PCA = orthogonal directions of max variance; scree plot (keep 80–90%); biplot arrows same direction = correlated. Linear only.</li>
<li><b>LDA</b> uses labels to separate classes. <b>MDS</b> preserves pairwise distances. Isomap = geodesic. <b>t-SNE/UMAP</b> keep local neighborhoods; cluster sizes and gaps mean nothing; perplexity ≈ neighbors.</li>
<li>Pitfalls: Anscombe, <b>MAUP</b> (region boundaries), <b>ecological fallacy</b> (group → individual), <b>Simpson's paradox</b> (trend reverses when pooled).</li></ul>`},
{t:"21 · Tabular data", h:`<ul>
<li>Keys → layout: 1 key list, 2 keys matrix, 3 volume, many recursive subdivision. Spatial channels are most effective.</li>
<li>Task → chart: magnitude = sorted bars/dot plot · part-to-whole = stacked bar (pie only 2–3 parts), waffle, treemap · distribution = histogram/box+points · deviation = diverging bars/colors, arrow chart · change over time = line, small multiples, log scale · ranking = sorted bars, bump chart · correlation = scatterplot, matrix, SPLOM, parallel coords.</li>
<li>Sort bars unless natural order; bars start at 0 (dots/lines needn't). No lines between categories. Bank to 45° (Cleveland; Talbot says ~60°).</li>
<li>Horizon graphs, streamgraphs (big picture, not exact values), connected scatterplots, waterfall.</li>
<li>SPLOM ~20 dims, 500–1k records. <b>Parallel coordinates</b>: items = polylines; positive correlation = parallel lines, negative = cross at one point; only adjacent axes compare → reorder + brush; overplotting → transparency/bundling/clustering.</li>
<li>Tables: right-align numbers, same precision, light gridlines, units in headers.</li></ul>`},
{t:"21 · Trees & graphs", h:`<ul>
<li>Degree = number of edges at a node; undirected adjacency matrix has 2 entries per edge. Tree = connected + acyclic.</li>
<li>Tree layouts: node-link, layered (icicle, sunburst), indentation (lots of scrolling), enclosure (<b>treemap</b>: sizes, hard to read depth).</li>
<li><b>Reingold–Tilford</b>: bottom-up, pack subtrees, center parents, no crossings, same subtrees drawn the same.</li>
<li><b>Sugiyama</b>: layered, for DAGs with top-down order.</li>
<li><b>Force-directed</b>: repulsion C·m₁m₂/d² on all pairs (2× distance → ¼ force); springs C·(d−L) on edges only. O(n²) per step → <b>Barnes–Hut</b> O(n log n). Local minima → simulated annealing. Dense graphs → hairball.</li>
<li><b>Matrix</b> for large/dense graphs and adjacency (needs good ordering — clustering); <b>node-link</b> for paths in small sparse graphs. NodeTrix hybrid.</li>
<li>Edge bundling (hard to trace one edge), arc, chord, <b>Sankey</b> (flow width), PivotGraph, motif glyphs.</li></ul>`},
{t:"23 · Set visualization", h:`<ul>
<li>Sets are <b>categorical</b> data. <b>Partition</b> = one value per item (one color per brick); <b>overlapping</b> = item in many sets (47% of movies have 2+ genres).</li>
<li>Ops: union A∪B (either), intersection A∩B (both), difference A\B (in A, not B). Tasks: about <b>items</b> (which sets?), about <b>sets/overlaps</b> (sizes, largest combo, A inside B?), about <b>attributes</b> (are Drama∩Romance rated higher?).</li>
<li><b>Venn</b>: all possible regions, <b>2ⁿ−1</b> (3→7, 4→15, 7→127); OK for 2–3 sets. <b>Euler</b>: only existing overlaps. Area-proportional: exact is impossible with circles for 3+ sets → <b>ellipses</b> fit better.</li>
<li><b>Parallel sets</b>: PC for categorical data (few values, no order); boxes = frequency, ribbons colored by active dimension; relationships, not outliers; like Sankey.</li>
<li><b>Pairwise matrix</b>: scalable, no 3+-way overlaps, no attributes. <b>OnSet</b>/linear diagrams: membership per item; many sets, few items. <b>Radial Sets</b>: segments = sets, ribbons = overlaps; hard to read one combination.</li>
<li><b>UpSet</b>: matrix column = one combination, bar = its size; sorted, empty ones dropped; many sets + attributes. Breaks at dozens of sets with many nonempty combos.</li>
<li>Fixed positions (maps, graphs): <b>LineSets</b> (curve through members), <b>Bubble Sets</b> (outline), <b>Kelp</b>/KelpFusion — tangle with many sets.</li></ul>`},
{t:"24 · Maps", h:`<ul>
<li>Only use a map when position matters — it costs you the position channel. Route maps (Agrawala &amp; Stolte): straighten lines, snap turns to 90°, expand turn regions, shrink long roads. <b>Tube map</b> (Beck 1933): connections, not distances.</li>
<li>Points: quantitative → <b>size</b>, categorical → <b>hue</b>. Overplotting → <b>hexbin</b>/kernel density (bin size changes the story). No rainbow: invents borders; one hue light→dark.</li>
<li>Uncertainty: hurricane <b>cone</b> = where the center stays 60–70% of the time (not size/damage). <b>Value-suppressing palette</b>: less certain → fewer, grayer colors.</li>
<li><b>Isopleth</b>/isolines (Halley 1701) for values measured everywhere. <b>Choropleth</b> (Dupin 1826) = areas shaded by value.</li>
<li>Choropleth pitfalls: (1) <b>counts</b> just map population → shade <b>rates</b>, show counts with symbols; (2) <b>class breaks</b>: equal interval = equal widths, quantiles = equal counts, natural breaks = gaps — say which; (3) <b>big empty areas</b> get the ink (86% land vs 51% vote); (4) <b>MAUP</b>: units/boundaries change the picture.</li>
<li>Alternatives: <b>proportional symbols</b> (totals; overlap), <b>dot density</b> (random dots look real), <b>value-by-alpha</b> (fade sparse areas), <b>bivariate</b> 3×3 colors.</li>
<li><b>Cartogram</b> = areas resized by data (Levasseur 1868; diffusion, Gastner–Newman): memorable, hard to read values. <b>Tile grid</b>: every state equal; loses shape/adjacency.</li>
<li>Projections: sphere tears when flattened. <b>Azimuthal</b> = direction, <b>equal-area</b> = area, <b>conformal</b> = local shape (Mercator: inflates poles).</li></ul>`},
],
"jp-final": [
{t:"Exam format (from sensei)", h:`<ul>
<li>Thu 12/17, 1–3pm. <b>You may look at the red book (Quartet).</b> Mainly L3, comprehensive (L1–2 too).</li>
<li>1. 聴解: 予約の電話 · 店での注文 · 旅行の相談 (T/F, multiple choice, Q&amp;A)</li>
<li>2. 文法 (敬語)</li>
<li>3. 読解: トラベルガイド · 日本らしさ (T/F, multiple choice, Q&amp;A)</li>
<li>4. ミニ作文</li></ul>
<p><b>Points you lost before:</b> casual style in a self-intro, invented keigo (お見にする), mixing up who does the action in ～ていただく/くださる/causatives, past vs. future (会いできた), なら with な-adj, きっかけ used for a reason.</p>`},
{t:"Keigo table (特別な敬語)", h:`<table class="kt"><tr><th>普通</th><th>尊敬語 (they do it)</th><th>謙譲語 (I do it)</th></tr>
<tr><td>いる</td><td>いらっしゃる</td><td>おる</td></tr>
<tr><td>行く・来る</td><td>いらっしゃる</td><td>まいる・うかがう(visit)</td></tr>
<tr><td>言う</td><td>おっしゃる</td><td>もうす・もうしあげる</td></tr>
<tr><td>見る</td><td>ごらんになる</td><td>はいけんする</td></tr>
<tr><td>食べる・飲む</td><td>めしあがる</td><td>いただく</td></tr>
<tr><td>する</td><td>なさる</td><td>いたす</td></tr>
<tr><td>知っている</td><td>ごぞんじだ</td><td>ぞんじている</td></tr>
<tr><td>会う</td><td>おあいになる</td><td>おめにかかる</td></tr>
<tr><td>聞く</td><td>おききになる</td><td>うかがう</td></tr>
<tr><td>あげる / くれる / もらう</td><td>くださる (=くれる)</td><td>さしあげる / いただく</td></tr>
<tr><td>です / ある</td><td>でいらっしゃる</td><td>でございます / ございます</td></tr>
<tr><td>～ている</td><td>～ていらっしゃる</td><td>～ております</td></tr></table>
<ul><li>Regular: 尊敬 <b>お/ご + stem + になる</b> (お待ちになる); 謙譲 <b>お/ご + stem + する</b> (お持ちします).</li>
<li>Talking to an outsider about your own company's people → 謙譲 (鈴木は会議に出ております).</li>
<li>Requests: ～ていただけませんか / ～ていただけないでしょうか (most polite) / ～てくださいませんか.</li></ul>`},
{t:"Who does it? (授受・使役)", h:`<ul>
<li>AはBに～て<b>もらう/いただく</b> → <b>B does it</b> for A. 先生に推薦していただく = the teacher recommends.</li>
<li>Aが～て<b>くれる/くださる</b> → <b>A does it</b> for me (or my in-group).</li>
<li>Aが～て<b>あげる/さしあげる</b> → A does it for someone else (not me). ～てあげる to a superior sounds rude.</li>
<li>Causative: AがBに～<b>させる</b> → <b>B does it</b> (A makes/lets). スタッフに描かせなかった = the staff didn't draw.</li>
<li>Causative-passive: Aが～<b>させられる</b> → A is made to do it (考えさせられる = makes you think).</li>
<li>お伝えください / ～ていただけたらうれしい → the <b>reader</b> does the action.</li></ul>`},
{t:"L3 grammar (文型・表現ノート)", h:`<ul>
<li><b>～うちに</b>: while X lasts (before it's too late). Vている/Vない/いA/なAな/Nの + うちに. 暗くならないうちに. Y can't be negative → use うちは.</li>
<li><b>何と言っても</b> X: undeniably X / X is the best.</li>
<li><b>Nにとって</b>: from N's perspective + quality word (大切・難しい・便利). ✕ with 好き/嫌い/いい/賛成/反対.</li>
<li><b>Nとして</b>: as N (role): 翻訳家として働く, 趣味としてやる.</li>
<li><b>～ため(に)</b> = because (formal): 台風のため, 不便なために, 病気になったため.</li>
<li><b>Nによって</b> + 違う/異なる/変わる: depending on N (国によって異なる). Embedded question OK: どれだけ働くかによって.</li>
<li><b>Vる + べきだ/べきではない</b>: should (general opinion). すべきだ OK. Your own duty → ～なければならない. Rules → なければならない/てはいけない, not べき.</li>
<li><b>～からといって</b> + ～とは限らない / ～てはいけない / ～わけではない: just because X doesn't mean Y. Casual: からって.</li>
<li><b>～とは限らない</b>: not always (partial negation), with 必ずしも/いつも/みんな. なA/N + (だ).</li>
<li><b>Vる + のに</b> + 使う/必要だ/便利だ/役に立つ/かかる: for the purpose of.</li></ul>`},
{t:"L2 grammar", h:`<ul>
<li><b>Formal て (連用中止形)</b>: stem instead of て in writing (行き、食べ、であり).</li>
<li><b>～てくる</b> (change up to now / toward speaker) vs <b>～ていく</b> (from now on / away).</li>
<li><b>しか～ない</b>: only (with negative).</li>
<li><b>ことにする</b> (my decision) vs <b>ことになる</b> (decided for me). <b>ようにする</b> (make an effort) vs <b>ようになる</b> (change happens).</li>
<li><b>「気」</b>: 気になる, 気がする, 気をつける, 気に入る…</li>
<li><b>おかげで</b> (thanks to → good) vs せいで (bad).</li>
<li><b>XばXほど</b>: the more X the more Y (勉強すればするほど, 安ければ安いほど).</li>
<li><b>(まるで)Nのようだ</b>: just like N.</li></ul>`},
{t:"L1 grammar", h:`<ul>
<li><b>Nといえば</b>: speaking of N. <b>～なら</b>: if (it's the case that); なA/N + なら (ひまなら, no だ).</li>
<li><b>～とおり(に)/Nどおり(に)</b>: as, in the same way (思っていたとおり, 予定どおり).</li>
<li><b>～らしい</b> (seems, hearsay) vs <b>Nらしい</b> (typical of N: 春らしい, 日本らしい).</li>
<li><b>～ために</b> (purpose; volitional verbs) vs <b>～ように</b> (non-volitional / potential / ない). <b>～ためのN</b>.</li>
<li><b>～がきっかけで</b>: the event that triggered a change (not an ongoing reason).</li>
<li><b>～ようになる / なくなる / ようにする</b>. <b>Nによると</b> + らしい/そうだ.</li></ul>`},
{t:"Brush-up: styles & hearsay", h:`<ul>
<li>Styles: です・ます (polite; SNS to strangers, emails, 作文 unless told otherwise) · だ (casual/plain) · である (essays, reports).</li>
<li>そうだ (looks: 降りそう / hearsay: 降るそうだ) · らしい (hearsay/seems) · ようだ (seems, judgment from evidence; formal) · みたいだ (casual ようだ).</li>
<li>あげる/くれる/もらう: Giver は Receiver(✕私) に あげる · Giver は (私)に くれる · Receiver は Giver に もらう. Humble: さしあげる/いただく; honorific くれる → くださる.</li></ul>`},
{t:"作文 checklist", h:`<ol>
<li>です・ます style all the way through (unless told otherwise).</li>
<li>Use 4+ target expressions and <b>underline</b> them (下線).</li>
<li>Use kanji you know — kanji and spelling are graded.</li>
<li>Hit the sentence count (≈7–8文).</li>
<li>Mix complex sentences: ～ために、～うちに、～にとって、～からといって～とは限らない、～べきだと思います.</li>
<li>Re-read for: particles, past vs. non-past, な-adj + なら/な, no の between a verb and a noun.</li></ol>`},
],
japanese: [
{t:"How to use this track", h:`<p>General review for staying sharp: Genki I &amp; II (grammar, vocab, kanji), Quartet vocab and grammar, and katakana. Use <b>Words</b> and <b>Kanji</b> below to browse lists by lesson with the meanings hidden, and Practice → Flashcards to drill.</p>`},
],
};

window.READINGS = [
{t:"読解: トラベルガイド「金沢」", kind:"Reading", text:`金沢は石川県にある町で、江戸時代の古い町並みが今もたくさん残っています。東京から新幹線で約二時間半で行けるので、週末の旅行にもぴったりです。

金沢と言えば、何と言っても兼六園でしょう。日本三名園の一つとして有名で、季節によって違う美しさが楽しめます。特に冬は、木の枝を雪から守るための「雪吊り」が見られます。

ひがし茶屋街では、着物を着て歩くこともできます。着物のレンタル店は朝九時から開いていますが、人気があるので、早めに予約するべきです。

また、金沢は海が近いので、魚がとてもおいしいです。近江町市場では、新鮮なお寿司や海鮮丼が食べられます。ただし、市場の店は夕方には閉まってしまうところが多いので、お昼のうちに行ったほうがいいでしょう。

金沢は小さい町なので、バスや自転車で回るのに便利です。一日乗車券を買えば、観光地を回るバスに何回でも乗れます。`,
qs:[
{type:"tf", q:"東京から金沢まで新幹線で五時間かかる。", a:false, e:"約二時間半です。"},
{type:"tf", q:"兼六園は季節によって楽しめる美しさが違う。", a:true, e:"「季節によって違う美しさが楽しめます」"},
{type:"tf", q:"着物のレンタルは予約しなくても必ず借りられる。", a:false, e:"人気があるので早めに予約するべき、と書いてあります（必ず借りられるとは限らない）。"},
{type:"mc", q:"「雪吊り」は何のためのものですか。", a:"木の枝を雪から守るため", w:["雪を集めて遊ぶため","観光客が写真を撮るため","市場の魚を冷やすため"]},
{type:"mc", q:"近江町市場に行くなら、いつがいいですか。", a:"お昼のうちに", w:["夜遅く","夕方以降","朝五時前"]},
{type:"qa", q:"金沢で観光地を回るのに、どうして一日乗車券が便利なのですか。", model:"一日乗車券を買えば、観光地を回るバスに何回でも乗れるからです。"},
]},
{t:"読解: 日本らしさとは", kind:"Reading", text:`「日本らしさ」とは何でしょうか。外国人にとって、日本らしいものと言えば、お寺や着物、すしなどが思い浮かぶかもしれません。しかし、日本に住んでいる人にとっては、毎日の生活の中にある小さな習慣こそが日本らしいと感じられることも多いようです。

たとえば、電車が時間どおりに来ること、店員がていねいにあいさつをすること、道に落とした財布が交番に届けられることなどです。これらは日本人にとって当たり前のことですが、海外から来た人はよくおどろきます。

一方で、日本人がみんな同じように考えているとは限りません。若い人とお年寄りでは、「日本らしさ」についての意見が大きく違うこともあります。また、日本に住んでいるからといって、日本の伝統文化をよく知っているとは限りません。

日本らしさは、時代によって少しずつ変わっていくものです。大切なのは、古いものを守りながら、新しいものも受け入れていくことではないでしょうか。`,
qs:[
{type:"tf", q:"日本に住んでいる人は、毎日の小さな習慣を日本らしいと感じることがある。", a:true, e:"第一段落の最後。"},
{type:"tf", q:"日本人はみんな「日本らしさ」について同じ意見を持っている。", a:false, e:"「みんな同じように考えているとは限りません」"},
{type:"tf", q:"日本に住んでいる人は、必ず伝統文化をよく知っている。", a:false, e:"「住んでいるからといって…よく知っているとは限りません」"},
{type:"mc", q:"筆者によると、日本らしさは…", a:"時代によって少しずつ変わっていく", w:["昔からまったく変わらない","外国人だけが決める","若い人だけのものだ"]},
{type:"mc", q:"海外から来た人がおどろくこととして書かれていないのはどれですか。", a:"コンビニが二十四時間開いていること", w:["電車が時間どおりに来ること","店員がていねいにあいさつすること","落とした財布が交番に届けられること"]},
{type:"qa", q:"筆者は何が大切だと言っていますか。", model:"古いものを守りながら、新しいものも受け入れていくことが大切だと言っています。"},
]},
{t:"聴解スクリプト: 予約の電話", kind:"Listening script (read aloud)", text:`店員：お電話ありがとうございます。レストラン「さくら」でございます。
客：もしもし、予約をお願いしたいんですが。
店員：はい。何日のご予約でしょうか。
客：今週の土曜日、夜七時からお願いします。
店員：何名様でいらっしゃいますか。
客：四人です。
店員：申し訳ございません。七時は満席でございます。八時からでしたら、ご用意できますが…。
客：じゃあ、八時でお願いします。それから、一人が肉を食べられないんですが…。
店員：かしこまりました。お肉を使わない料理もご用意できます。お名前とお電話番号をいただけますか。
客：トフィクです。番号は090-1234-5678です。
店員：トフィク様、土曜日の夜八時、四名様ですね。お待ちしております。`,
qs:[
{type:"tf", q:"客は七時に予約できた。", a:false, e:"七時は満席なので八時になりました。"},
{type:"tf", q:"予約は四人だ。", a:true, e:"「四人です」"},
{type:"mc", q:"客が店員に伝えた特別なお願いは何ですか。", a:"一人が肉を食べられない", w:["窓の近くの席がいい","誕生日のケーキがほしい","子どもの椅子がいる"]},
{type:"mc", q:"「お待ちしております」はどんな敬語ですか。", a:"謙譲語（お＋stem＋する）＋～ておる", w:["尊敬語（お＋stem＋になる）","丁寧語だけ","普通の言い方"]},
{type:"qa", q:"店員は客に何を聞きましたか（三つ）。", model:"何日の予約か、何名か、名前と電話番号を聞きました。"},
]},
{t:"聴解スクリプト: 店での注文", kind:"Listening script (read aloud)", text:`店員：いらっしゃいませ。ご注文はお決まりですか。
客：えっと、このランチセットは何がついていますか。
店員：サラダとスープ、それからお飲み物がついております。
客：じゃあ、ランチセットを一つください。飲み物はアイスコーヒーで。
店員：かしこまりました。ご飯とパン、どちらになさいますか。
客：ご飯でお願いします。あ、それと、このケーキも一つ。
店員：ケーキはお食事の後でお持ちしましょうか。
客：はい、そうしてください。
店員：ランチセットがお一つ、アイスコーヒー、ご飯、ケーキは食後ですね。少々お待ちください。`,
qs:[
{type:"tf", q:"ランチセットにはデザートがついている。", a:false, e:"サラダ・スープ・飲み物です。ケーキは別に注文しました。"},
{type:"tf", q:"客はパンではなくご飯を選んだ。", a:true, e:"「ご飯でお願いします」"},
{type:"mc", q:"ケーキはいつ持ってきますか。", a:"食事の後", w:["食事の前","食事と一緒に","持ち帰り"]},
{type:"mc", q:"「どちらになさいますか」の「なさる」は何の尊敬語ですか。", a:"する", w:["言う","いる","食べる"]},
{type:"qa", q:"客が注文したものを全部言ってください。", model:"ランチセット（ご飯、アイスコーヒー）とケーキを一つ注文しました。"},
]},
{t:"聴解スクリプト: 旅行の相談", kind:"Listening script (read aloud)", text:`学生：先生、冬休みに日本を旅行しようと思っているんですが、ご相談してもよろしいでしょうか。
先生：ええ、もちろん。どこに行く予定ですか。
学生：東京と京都に行きたいんですが、一週間しかないんです。
先生：そうですか。一週間なら、東京に三日、京都に三日、移動に一日がいいでしょうね。
学生：京都では何を見るべきでしょうか。
先生：お寺も有名ですが、冬は人が少ないうちに、朝早く行くのがおすすめですよ。それから、京都の人にとって大切な年末の行事も見られるかもしれません。
学生：新幹線のチケットは前もって買っておいたほうがいいですか。
先生：年末は込むので、早めに予約しておいたほうがいいですよ。
学生：わかりました。ありがとうございました。`,
qs:[
{type:"tf", q:"学生は二週間旅行する。", a:false, e:"一週間しかありません。"},
{type:"tf", q:"先生は京都のお寺に朝早く行くことをすすめた。", a:true, e:"「人が少ないうちに、朝早く」"},
{type:"mc", q:"先生がすすめた日程はどれですか。", a:"東京三日、京都三日、移動一日", w:["東京五日、京都二日","京都だけ一週間","東京一日、京都六日"]},
{type:"mc", q:"新幹線のチケットについて、先生は何と言いましたか。", a:"年末は込むので早めに予約したほうがいい", w:["当日買えば大丈夫だ","買わなくてもいい","京都で買うべきだ"]},
{type:"qa", q:"学生は最初に先生に何と言って相談をお願いしましたか。", model:"「ご相談してもよろしいでしょうか」と言いました。"},
]},
];

window.ESSAY = {
expressions:["うちに","何と言っても","にとって","として","ため","によって","べき","からといって","とは限らない","のに","といえば","なら","とおり","らしい","ために","ように","きっかけ","ようになる","ことにする","ことになる","おかげで","ほど"],
prompts:[
"あなたが友達にすすめたい日本の町（または好きな町）について、トラベルガイドのように紹介してください。",
"あなたにとって「日本らしさ」とは何ですか。例をあげて書いてください。",
"日本に留学しているうちに、してみたいことについて書いてください。",
"日本語を勉強し始めたきっかけと、これからの目標について書いてください。",
],
model:`私にとって、日本らしさと言えば、何と言っても人のていねいさだと思います。去年、京都に旅行したとき、駅で道に迷ってしまいました。すると、駅員さんが地図を見せながら、ていねいに説明してくださいました。日本では、店でも駅でも、人々が親切に対応してくれます。もちろん、日本人だからといって、みんながていねいだとは限りません。しかし、私はこの経験がきっかけで、日本の文化にもっと興味を持つようになりました。日本にいるうちに、いろいろな町を訪ねて、日本らしさをもっと見つけたいと思います。`,
};
