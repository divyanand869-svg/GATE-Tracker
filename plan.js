const semesterLessons={
 "1": [
  "LP formulation & graphs",
  "Define decision variables, max/min objective, resource constraints and non-negativity.",
  "Formulate two LPs. For example, make desks and chairs for profit 3 and 2 using 2 and 1 hours, with 8 hours and 5 items allowed. Reverse the profits for model 2.",
  "Draw both feasible regions, list the vertices and mark the best point for each. Stop here. Simplex is Day 4."
 ],
 "2": [
  "Data science foundations",
  "Define scope, lifecycle and roles of the analyst, engineer and data scientist.",
  "Separate structured tables, semi-structured JSON and unstructured text or images. Classify 6 examples.",
  "Draw one lifecycle from a question to evaluation. Add a responsible role at every stage."
 ],
 "3": [
  "What data science does",
  "Study data, information, insight and decision. Distinguish description, prediction and recommendation.",
  "Take a campus canteen. Define a demand question, three input fields and a measurable output.",
  "Draw the path from raw orders to a staffing decision. Give one example of each analysis type."
 ],
 "4": [
  "Simplex method",
  "Convert a maximisation LP to standard form using slack variables. Identify basic and non-basic variables.",
  "Use max 3x + 2y with 2x + y ≤ 8, x + y ≤ 5 and x,y ≥ 0. Choose entering and leaving variables by reduced costs and the ratio test.",
  "Show the initial tableau and every pivot. Compare the optimum with the graph from Day 1."
 ],
 "5": [
  "Descriptive statistics",
  "Learn mean, median, mode, range, variance and standard deviation. Distinguish sample and population denominators.",
  "Calculate all six measures for [2,2,4,5,7] using population variance.",
  "Replace 7 with 27, recalculate the mean and median and explain the outlier effect."
 ],
 "6": [
  "Applications across sectors",
  "Compare applications in healthcare, finance, retail and education.",
  "For each sector list one decision, input, expected output and error cost.",
  "Build a four-row comparison. Explain how prediction errors affect two different users."
 ],
 "7": [
  "Big M method",
  "Study ≥ and equality constraints, surplus variables and the need for an artificial basis.",
  "For min x + 2y with x + y ≥ 3, x + 3y ≥ 6 and x,y ≥ 0, construct the penalised objective and first tableau.",
  "Perform the pivots and confirm both artificial variables leave the solution at zero."
 ],
 "8": [
  "Probability & discrete distributions",
  "Study events, complements and independence. Compare fixed trials with counts per interval.",
  "Find P(X=2) for Binomial(5,0.4) and Poisson(2). Compute each mean and variance.",
  "Write one use case per distribution and justify why it fits."
 ],
 "9": [
  "Python’s role in data science",
  "Learn the purpose of notebooks, NumPy arrays, Pandas tables, plotting libraries and scikit-learn models.",
  "Map reading a CSV, cleaning it, calculating a mean, plotting a chart and predicting demand to tools.",
  "Make a five-step diagram. Explain each tool in one sentence. No coding required today."
 ],
 "10": [
  "Two-phase simplex",
  "Separate feasibility from optimisation. Write the Phase I objective as the sum of artificial variables.",
  "Reuse Day 7’s LP. Reach a zero Phase I objective, remove artificial columns, then restore the real objective.",
  "Show the two phases separately. Check your result against Big M and state what a positive Phase I minimum means."
 ],
 "11": [
  "Normal distribution",
  "Study the bell curve, mean, variance, symmetry and the standard normal variable.",
  "For mean 60 and standard deviation 10, standardise 50 and 80. Use a z table for the probability between them.",
  "Shade the interval and explain when normal, Poisson and binomial models differ."
 ],
 "12": [
  "Privacy, security and ethics",
  "Separate consent, personal data, minimisation, access control, bias and fairness.",
  "Audit a student attendance app. Identify two unnecessary fields, one security risk and one biased decision.",
  "Write four safeguards and a short recommendation on retention."
 ],
 "13": [
  "Revised simplex & degeneracy",
  "Compare the full tableau with the basis matrix, inverse basis, basic values and reduced costs.",
  "On the Day 4 LP, calculate one revised-simplex pivot. Then add x ≤ 3 and check the binding constraints at (3,2).",
  "Write the new basis, identify degeneracy and explain how a zero basic variable can cause a tie."
 ],
 "14": [
  "Covariance & correlation",
  "Compare covariance sign, Pearson correlation, scale dependence and association versus causation.",
  "Use X=[1,2,3,4] and Y=[2,3,5,6]. Calculate covariance and correlation.",
  "Multiply Y by 10 and explain which statistic changes. Finish Unit 1."
 ],
 "15": [
  "Past and future of data science",
  "Trace the shift from descriptive statistics and databases to machine learning and modern data products.",
  "Compare the roles of analysts, domain experts, engineers and next-generation data scientists.",
  "Make a timeline and list three skills needed to explain and audit model outputs."
 ],
 "16": [
  "Duality & limits of LP",
  "Review primal and dual variables, inequality directions, weak and strong duality and complementary slackness.",
  "Write the dual of Day 4’s model. Find feasible dual values with the same objective as your primal optimum.",
  "Verify both objective values and give two situations where linearity or divisibility fails. Unit 1 ends here."
 ],
 "17": [
  "Transportation model",
  "Define sources, destinations, costs, supply and demand. Write objective and balance constraints.",
  "Use costs [2,3,1] and [5,4,8], supply [20,30] and demand [10,15,25]. Allocate by northwest corner.",
  "Compute cost, verify all totals, then change total demand to 55 and show the dummy row."
 ],
 "18": [
  "Python & Jupyter basics",
  "Create a notebook with Markdown and code cells. Cover variables, int, float, str, bool, casting, operators and precedence.",
  "Write four expressions for total marks, average, percentage and pass status.",
  "Restart and run all cells. Save the notebook with outputs and label the type of each result."
 ],
 "19": [
  "Analytics process",
  "Study problem framing, collection, cleaning, exploration, interpretation and communication.",
  "Create a 10-row sales table with item, day, units and price. Define revenue and one question about sales.",
  "Write the process in order from memory. State a quality check for every stage."
 ],
 "20": [
  "Initial transportation solutions",
  "Learn least-cost allocation and Vogel’s penalties, including ties.",
  "Solve Day 17’s balanced table once by least cost and once by Vogel’s method.",
  "Compare totals and check the number of basic cells against m + n − 1. Identify a degenerate start."
 ],
 "21": [
  "Conditions & loops",
  "Use comparisons, Boolean operators, if/elif/else, for, while, range, break and continue.",
  "Classify marks [28,45,67,91] into grades. Count passing scores twice using different loops.",
  "Test boundary scores 39 and 40 and check both loops give the same count."
 ],
 "22": [
  "Quantitative EDA",
  "Study missing counts, duplicate checks, frequency tables, mean, median, range and quartiles.",
  "Add revenue to the sales table. Summarise units and revenue by item. Flag one suspicious value.",
  "Report a frequency table, four numeric summaries and the reason for each flag."
 ],
 "23": [
  "Optimal transportation plan",
  "Study MODI potentials, opportunity costs and closed improvement loops.",
  "Apply MODI to Day 17’s northwest plan. Choose an entering cell and update alternating plus/minus allocations.",
  "Continue to optimality. Show the final reduced costs and total saving."
 ],
 "24": [
  "Functions & modules",
  "Define parameters, default arguments, local scope and return values. Import math and statistics.",
  "Write a grade function and a summary function returning mean and population deviation.",
  "Run three tests including a single value. Specify how you handle empty input."
 ],
 "25": [
  "Graphical EDA",
  "Choose a bar chart for item totals, a histogram for revenue and a scatterplot for units versus price.",
  "Sketch all three using the sales table. Label axes, bins and units.",
  "Write one insight from each plot and explain which plot can reveal a skewed distribution."
 ],
 "26": [
  "Assignment problem",
  "Write the one-to-one assignment model. Study row reduction, column reduction and minimum line cover.",
  "Solve the cost matrix [9,2,7], [6,4,3], [5,8,1] by the Hungarian method.",
  "Give each worker one job, total the original costs, and explain a dummy job and a maximisation conversion."
 ],
 "27": [
  "Python collections",
  "Compare lists, tuples, dictionaries and sets. Cover indexing, slicing, mutability, key lookup and uniqueness.",
  "Store five (student, mark) tuples in a list. Group by student using a dictionary and find unique marks.",
  "Print one slice, frequency counts and unique values. Explain which types are mutable."
 ],
 "28": [
  "Conclusions and predictions",
  "Distinguish an observed fact, an inference and a forecast. Review assumptions, validation and uncertainty.",
  "Use the first eight rows to estimate mean revenue. Compare that estimate with the final two rows.",
  "Write two supported conclusions, one prediction and an error calculation. Finish Unit 2."
 ],
 "29": [
  "Job sequencing",
  "Review Johnson’s rule, earliest and latest positions, makespan and idle time.",
  "Schedule A–E on two machines. Use M1 times [3,8,7,4,2] and M2 times [6,4,5,9,3].",
  "Draw the two-machine timeline and calculate completion and idle times. Finish Unit 2."
 ],
 "30": [
  "Files, CSV and JSON",
  "Read and write text with a context manager. Use CSV headers, type conversion and JSON load/dump.",
  "Create a five-row CSV with name and marks. Convert it to a JSON list and read it back.",
  "Check row count and numeric types after the round trip. Save both files and the notebook."
 ],
 "33": [
  "Payoffs & saddle points",
  "Define two-person zero-sum games, row maximin, column minimax and pure strategies.",
  "Test [3,1], [4,2] and [4,1], [2,3] for saddle points.",
  "State the optimal pure strategies and value where possible. Explain why the second game needs mixing."
 ],
 "34": [
  "NumPy arrays",
  "Create arrays with array, arange and zeros. Inspect ndim, shape, dtype and size.",
  "Reshape 12 integers into a 3 × 4 array and convert to float.",
  "Print the array metadata before and after conversion."
 ],
 "35": [
  "Retention problem",
  "Define customer retention, churn, observation window and prediction horizon.",
  "Choose a subscription service. Define a cohort and a 30-day retention label.",
  "Draw a timeline showing which events may become features and which determine the outcome."
 ],
 "36": [
  "Dominance rules",
  "Learn how the maximiser eliminates rows and the minimiser eliminates columns, including weak dominance.",
  "Reduce [4,1,5], [2,3,4], [1,0,2]. Mark each eliminated strategy and the inequality used.",
  "Write the reduced game and explain when equal payoffs permit removal."
 ],
 "37": [
  "Indexing and slicing",
  "Study row, column, negative index, slices, views, copies and Boolean masks.",
  "Extract the last row, alternate columns and elements above 5 from Day 34’s array.",
  "Modify one view and one copy. Show which change reaches the source."
 ],
 "38": [
  "Feature generation",
  "Separate raw fields, derived features and the target. Study aggregation, counts and ratios.",
  "Create five sample customers with visits, purchases, last visit and monthly spend.",
  "Calculate recency, frequency and average spend for each. Specify a zero-purchase rule."
 ],
 "39": [
  "Mixed strategies · arithmetic",
  "Use the oddments method for a 2 × 2 game without a saddle point.",
  "Solve [4,1], [2,3]. Compute both players’ probability ratios.",
  "Normalise the ratios and verify that each opponent’s pure choice has the same expected payoff."
 ],
 "40": [
  "Broadcasting & maths",
  "Compare element-wise operations, reductions and axis conventions. Apply trailing-dimension compatibility.",
  "Add a length-4 vector to a 3 × 4 array and subtract column means.",
  "Verify each centred column has mean zero. Explain why a length-3 vector fails here."
 ],
 "41": [
  "Brainstorming predictors",
  "Compare behavioural, monetary, support and engagement signals.",
  "Propose eight possible retention features, two per category. Give a direction for each hypothesis.",
  "Choose three to test and explain the expected relationship with retention."
 ],
 "42": [
  "Mixed strategies · algebra",
  "Derive expected-payoff equations, indifference and the game value.",
  "Solve [5,1], [2,4] by equating expected payoffs for each player.",
  "Verify both probabilities are in [0,1] and compare with the arithmetic method."
 ],
 "43": [
  "Series and DataFrames",
  "Learn index labels, columns, Series versus DataFrame, loc and iloc.",
  "Make a 10-row table with student, group, hours and marks. Select one group and two columns.",
  "Save it as CSV and verify the reloaded shape and dtypes."
 ],
 "44": [
  "Domain expertise",
  "Study seasonality, product cycles and how business knowledge changes a feature definition.",
  "Compare grocery and insurance customers. Define inactivity thresholds for each.",
  "Explain why one common threshold fails and name two people who could validate the assumptions."
 ],
 "45": [
  "Rectangular games",
  "For 2 × n use the lower envelope. For m × 2 use the upper envelope.",
  "Plot [2,5,1], [4,1,6] against a mixing probability. Repeat with its transpose.",
  "Mark the active strategies and optimal intersection for each graph."
 ],
 "46": [
  "Pandas cleaning",
  "Study isna, duplicated, fillna, dropna, type conversion and string normalisation.",
  "Introduce one missing score, one duplicate and two spellings of a group in Day 43’s table.",
  "Clean a copy. Show before/after row counts and remaining missing values."
 ],
 "47": [
  "Creative feature design",
  "Learn interaction terms, time windows, trends and ratio features.",
  "Construct visits per week, recent activity change and spend per visit for two customers.",
  "Show all calculations and describe what each new feature captures."
 ],
 "48": [
  "Network construction",
  "Compare PERT and CPM, activities and events, precedence, dummy activities and redundant arcs.",
  "Draw a network with A and B starting together, C after A, D after A and B, and E after C and D.",
  "Label nodes and remove a redundant dependency. Verify every original precedence relation."
 ],
 "49": [
  "Grouping & aggregation",
  "Learn groupby, count, mean, median, agg, sorting and export.",
  "Calculate count, mean and median marks by group, then sort by mean.",
  "Export the summary and verify one group by hand."
 ],
 "50": [
  "Leakage and quality",
  "Identify information unavailable at prediction time, proxy targets and unstable fields.",
  "Inspect cancellation date, next invoice, prior visits and complaint count. Decide which are safe.",
  "Write an availability table with a cutoff date. Remove any feature using future events."
 ],
 "51": [
  "CPM forward & backward pass",
  "Study earliest start/finish and latest start/finish. Use maximum at merges and minimum on the reverse pass.",
  "Use Day 48’s A–E network with durations 3, 4, 5, 2, 3.",
  "Tabulate EST, EFT, LST and LFT. Identify the critical path and project duration."
 ],
 "52": [
  "Matplotlib comparisons",
  "Choose line charts for ordered observations, bars for categories and scatter for two numeric columns.",
  "Make one line plot of weekly scores, one group bar plot and one hours-versus-marks scatter.",
  "Add titles, axes and units. Write a single observation for each."
 ],
 "53": [
  "Filter selection",
  "Study low variance, redundancy, correlation and univariate relevance.",
  "Use six candidate features including one constant and one duplicate. Rank or eliminate them in stages.",
  "Keep three predictors and justify each decision without using a fitted model."
 ],
 "54": [
  "Slack and floats",
  "Distinguish event slack, total float, free float and independent float.",
  "Calculate the three floats for each activity on Day 51’s network. Use zero for negative independent float.",
  "Identify which activity can slip without delaying its successor and which can delay the whole project."
 ],
 "55": [
  "Matplotlib distributions",
  "Study histogram bins, boxplot quartiles, whiskers and potential outliers.",
  "Plot the same marks with two bin counts and a boxplot.",
  "Identify one conclusion sensitive to bin width and one visible across plots."
 ],
 "56": [
  "Wrapper selection",
  "Study forward selection, backward elimination, validation score and stopping rules.",
  "Use hypothetical validation scores A=.70, B=.68, C=.60, AB=.74, AC=.69, ABC=.73.",
  "Trace forward selection from scratch. State where it stops and count evaluated subsets."
 ],
 "57": [
  "PERT under uncertainty",
  "Study optimistic, most likely and pessimistic time, weighted mean and activity variance.",
  "Use time triples (2,5,8), (1,4,7), (3,6,9) on a single path.",
  "Compute expected path time, total variance and approximate probability of finishing within 17 days."
 ],
 "58": [
  "Seaborn plots",
  "Learn pairplot, heatmap and distribution plots. Use histplot or displot for the older distplot topic.",
  "Plot numeric columns, a labelled correlation heatmap and one distribution by group.",
  "Save three plots and identify the strongest visible association."
 ],
 "59": [
  "Embedded selection",
  "Learn how L1 penalties and tree-based importance can select features while training.",
  "Compare coefficients [0.8,0,−0.2] and importances [0.6,0.1,0.3] for three predictors.",
  "Show which features each method would retain with your stated threshold."
 ],
 "60": [
  "Project crashing",
  "Study normal and crash duration, incremental cost slope and changing critical paths.",
  "On Day 51’s network allow A, C and E to shorten by one day for 50, 30 and 80 respectively.",
  "Choose the cheapest feasible one-day reduction, update paths and check for a second critical path."
 ],
 "61": [
  "Scikit-learn preprocessing",
  "Distinguish fit, transform and fit_transform. Compare StandardScaler, MinMaxScaler and SimpleImputer.",
  "Split eight training rows from two test rows. Fit only on training data, then transform both.",
  "Show output shapes and explain how fitting on test rows leaks information."
 ],
 "62": [
  "Retention case review",
  "Compare filter, wrapper and embedded methods by cost, leakage risk and interpretability.",
  "Build a one-page feature plan with a cohort, target, time window, five candidates and a validation split.",
  "Defend a final set of three features and give one limitation of the proposed evaluation."
 ],
 "63": [
  "Queue structure",
  "Identify calling population, arrival rate, service rate, servers, capacity and queue discipline.",
  "Translate a bank counter and a finite parking queue into Kendall notation.",
  "Write arrival, service, capacity and FCFS assumptions for both cases."
 ],
 "64": [
  "EDA workflow",
  "Set an objective, unit of observation, target, variables and quality checks.",
  "Build a 20-row table with group, hours, attendance and marks. Inspect shape, sample rows, dtypes and summary statistics.",
  "Write three questions the table can answer and save an untouched copy."
 ],
 "65": [
  "Visualisation principles",
  "Define audience, question, unit of observation and visual encoding by position, size and colour.",
  "Write two different chart briefs for the same sales data, one for managers and one for analysts.",
  "For each, name the decision, chart and most important comparison."
 ],
 "66": [
  "Pure birth process",
  "Draw state transitions n → n + 1. Learn constant rate, initial state and Poisson counts.",
  "Start at zero with 3 arrivals/hour. Compute probabilities of 0, 1 and 2 arrivals in 30 minutes.",
  "Give the expected count and explain why there are no downward transitions."
 ],
 "67": [
  "Missing and inconsistent data",
  "Compare dropping, mean/median imputation, category cleanup and duplicate handling.",
  "Add three nulls, inconsistent group names and one duplicate. Create a cleaning log.",
  "Show one before/after table and justify the treatment for each column."
 ],
 "68": [
  "Chart selection",
  "Compare line, bar, histogram, boxplot, scatter and heatmap use cases.",
  "Match six questions to the six chart types. Distinguish distributions from comparisons.",
  "Give one unsuitable chart and explain why it would obscure the answer."
 ],
 "69": [
  "Pure death process",
  "Study downward transitions, absorbing state 0 and per-customer departure rates.",
  "Start with 4 independent customers, each leaving at rate 1/hour. Draw rates for all states.",
  "Find the expected number remaining after one hour and probability of an empty system."
 ],
 "70": [
  "Outlier detection",
  "Study IQR fences, z scores, data errors and legitimate extremes.",
  "Add one impossible attendance value and one unusual valid score. Flag them using IQR.",
  "Compare removal, clipping and retention. Record a justified choice for both rows."
 ],
 "71": [
  "Scales and integrity",
  "Review baselines, truncated axes, unequal bins, logarithmic scales and misleading area.",
  "Draw the same values 96,98,100 on a truncated and a zero-baseline bar chart.",
  "Explain the visual exaggeration and redraw one misleading chart."
 ],
 "72": [
  "Birth–death balance",
  "Combine arrival and service transitions. Write local balance and normalisation equations.",
  "Use states 0 to 3, arrival rate 2, service rate 3 and one server.",
  "Solve all four stationary probabilities and check their sum."
 ],
 "73": [
  "EDA visual checks",
  "Compare pairplots, correlation heatmaps and distribution plots before and after cleaning.",
  "Plot hours, attendance and marks, using group as a colour where appropriate.",
  "Report two patterns and one possible confounder. Avoid a causal claim."
 ],
 "74": [
  "Colour and accessibility",
  "Distinguish sequential, diverging and categorical palettes. Check contrast, labels and redundant encodings.",
  "Sketch a three-category comparison that stays readable in greyscale.",
  "Annotate a maximum and a trend. Replace a colour-only distinction with shapes or direct labels."
 ],
 "75": [
  "M/M/1 · unlimited capacity",
  "Study Poisson arrivals, exponential service, FCFS, utilisation and the stability condition.",
  "Use λ = 6 and μ = 10 per hour. Find ρ, P₀, P₃ and the chance of waiting.",
  "Explain what fails when λ ≥ μ. Do not use the finite-capacity formula here."
 ],
 "76": [
  "Categorical encoding",
  "Distinguish nominal and ordinal features, one-hot indicators and ordinal coding.",
  "Encode group and a low/medium/high attendance band. Test an unseen group.",
  "Show the output columns and explain why arbitrary numeric group IDs mislead."
 ],
 "77": [
  "Tools and workflow",
  "Compare spreadsheet charts, Matplotlib, Seaborn and interactive dashboard tools.",
  "Specify input format, transformation, chart and export format for two tools.",
  "Create one labelled chart in either tool and write why it suits your audience."
 ],
 "78": [
  "M/M/1 · waiting times",
  "Distinguish L, Lq, W, Wq and Little’s law for the queue versus the whole system.",
  "Use the previous rates. Find all four values and convert hours to minutes.",
  "Check W = Wq + 1/μ and verify Little’s law twice."
 ],
 "79": [
  "Scaling and normalisation",
  "Compare min–max scaling, z-score standardisation and unit-length normalisation.",
  "Transform hours and marks with two scalers. Normalise one observation vector separately.",
  "Compare ranges and means. Identify which statistics must be learned on training rows."
 ],
 "80": [
  "Industry case study",
  "Study two real-world examples such as a retail sales chart and a public health dashboard.",
  "Identify each audience, metric, interaction and main conclusion. Check the source and time range.",
  "Write one strength and one improvement per example. Sketch one redesign."
 ],
 "81": [
  "M/M/1/N · finite capacity",
  "Count the job in service in N. Study truncation, blocking and the ρ = 1 case.",
  "Set N = 4, λ = 5 and μ = 4 per hour. Find P₀, P₄ and the effective arrival rate.",
  "Compute mean occupancy and waiting time using admitted arrivals only."
 ],
 "82": [
  "Feature selection & importance",
  "Compare correlation filters, redundant features and model-based importance.",
  "Rank three predictors on training data. Remove a duplicate feature and compare the rankings.",
  "Give two reasons why a high importance score may be misleading."
 ],
 "83": [
  "Complex dataset preparation",
  "Study multiple variables, granularity, missing data and aggregation before plotting.",
  "Use 20 rows with date, region, item, quantity and price. Derive revenue and group by region and date.",
  "Make one tidy summary table. Compare its total with the raw revenue sum."
 ],
 "84": [
  "M/M/c · parallel servers",
  "Study shared FCFS, offered load, utilisation per server and stability.",
  "Take c = 2, λ = 8 and μ = 5 per server per hour. Draw the state-dependent service rates.",
  "Calculate P₀ and the Erlang C waiting probability."
 ],
 "85": [
  "PCA introduction",
  "Study centring, standardisation, principal directions, projection and explained variance.",
  "Fit PCA with two components to three standardised numeric columns. Read explained_variance_ratio_.",
  "Plot PC1 against PC2 and report retained variance. Contrast PCA with selecting columns."
 ],
 "86": [
  "Build a visual story",
  "Study layout, chart hierarchy, consistent units and meaningful annotations.",
  "Create a revenue trend, a regional comparison and a quantity-versus-price scatter from the same table.",
  "Arrange the three visuals on one page and label the main takeaway on each."
 ],
 "87": [
  "M/M/c · performance",
  "Relate waiting probability to queue length, queue delay and total time.",
  "Repeat Day 84’s calculation with three servers and compare it with two.",
  "Give Lq, Wq, L and W in a table. Decide which option meets a 5-minute mean queue delay."
 ],
 "88": [
  "End-to-end Python EDA",
  "Revisit cleaning, outliers, visualisation, encoding, scaling, feature selection and PCA.",
  "Run the complete notebook from raw data with a fixed train/test split and two final charts.",
  "Export a clean notebook with three findings, one limitation and a leakage check."
 ],
 "89": [
  "Final visualisation audit",
  "Check interpretability, scales, accessibility, source labels, caveats and decision relevance.",
  "Ask three questions about your dashboard and answer them using plotted values.",
  "Export the dashboard and attach three evidence-based findings, one limitation and one recommended action."
 ],
 "90": [
  "Queue model selection",
  "Compare pure birth, pure death, infinite single-server, finite single-server and multi-server cases.",
  "Classify five real examples, then solve one fresh finite queue with N = 3, λ = μ = 4 per hour.",
  "Report blocking, effective rate and mean time. Finish Unit 4."
 ]
}
const events=[['2026-12-18','2026-12-20','Tech Srijan'],['2027-01-30','2027-01-30','Attendance review'],['2027-02-01','2027-02-06','Minor exams · Units 1–2'],['2027-02-12','2027-02-13','Sports meet'],['2027-02-26','2027-02-28','Cultural programme'],['2027-03-22','2027-03-27','Mid-sem break'],['2027-04-17','2027-04-17','Last class day'],['2027-04-19','2027-04-24','Practicals & doubts'],['2027-04-22','2027-04-22','Attendance display'],['2027-04-26','2027-05-05','Major exams · Units 3–4'],['2027-05-05','2027-06-30','Session break'],['2027-05-07','2027-05-14','Social work / training'],['2027-05-13','2027-05-13','Semester result'],['2027-07-01','2027-07-10','Registration · second year']]
const start='2026-12-19',end='2028-02-29',date=d=>new Date(d+'T00:00:00Z'),add=(d,n)=>new Date(+date(d)+86400000*n).toISOString().slice(0,10),diff=(a,b)=>Math.round((date(a)-date(b))/86400000),fmt=(d,o={day:'numeric',month:'short'})=>date(d).toLocaleDateString('en-GB',{...o,timeZone:'UTC'}),between=(d,a,b)=>d>=a&&d<=b,ev=d=>events.filter(([a,b])=>between(d,a,b)).map(t=>t[2]).join(' · ')
const minor=d=>between(d,'2027-02-01','2027-02-06'),major=d=>between(d,'2027-04-26','2027-05-05'),exam=d=>minor(d)||major(d),light=d=>exam(d)||between(d,'2027-01-25','2027-01-31')||between(d,'2027-04-12','2027-04-25')||/Tech|Sports|Cultural|training/.test(ev(d))
const core=['BSM-212','BCS-261','BCS-262','BCS-263','ECS-103','ECS-203'],names=['Operational Research','DAA','COA','DBMS','Intro to Data Science','Data Science & Analytics using Python'],codes=core
const units4=[
['Formulate 2 LP models and graph the feasible region|Solve 2 simplex tableaux|Compare Big M and two-phase on 1 LP|Write the dual and check degeneracy','Balance 2 transport tables|Find a minimum-cost allocation and check optimality|Solve 2 Hungarian assignments|Sequence 5 jobs on two machines','Solve a saddle-point game and a mixed game|Reduce a 2×n game by dominance|Draw a PERT network and calculate three slacks|Find the critical path and crash one activity','Draw birth/death transitions|Compute L, W and utilisation for M/M/1|Compare finite and infinite queues|Solve one multi-server queue'],
['Rank 8 growth functions and trace 2 loops|Trace merge, quick, shell and heap sort|Compare counting and comparison sorts|Trace convex hull and matrix multiplication. Solve 2 recurrences','Trace Prim and Kruskal on one graph|Compare Dijkstra and Bellman–Ford|Fill a 0/1 knapsack table and compare greedy|Run Floyd–Warshall on 4 vertices. Model reliability or resource allocation','Draw a 4-queens search tree|Bound one TSP tour and solve subset sum|Insert 6 keys in red-black and B-trees|Compare binomial and Fibonacci heaps','Trace 2 string matches|Write a text justification recurrence|Compare NP-completeness and approximation|Trace a 4-point FFT and a randomized algorithm'],
['Encode 3 IEEE-754 values|Draw the fetch cycle and decode two instructions|Find effective addresses in 4 modes|Trace 4 register transfers and shifts','Trace signed multiply, division and one floating-point addition|Draw a carry lookahead adder and a decimal adjustment circuit|Compute CPI with 2 pipeline stalls|Compare hardwired and microprogrammed control','Compute cache tag, index and offset for 3 mappings|Trace replacement and write policies|Design a RAM bank and compare RAID levels|Trace 4 virtual addresses','Draw a polling timeline|Compare interrupt and DMA transfers|Compute serial transfer time|Diagram peripheral interfaces'],
['Compare file and DB architectures|Draw an ER model for course registration|Identify keys and cardinalities|Convert an extended ER diagram to tables','Write 4 relational algebra queries|Translate 2 queries to tuple and domain calculus|Write 3 joins and 2 grouped subqueries|Create a view and compare triggers, procedures and cursors','Find 3 attribute closures and candidate keys|Decompose to 3NF and BCNF|Verify lossless join and dependency preservation|Compare MVD and join dependencies','Draw precedence graphs for 3 schedules|Check view serializability and recovery|Trace 2PL and timestamp ordering|Recover a log from a checkpoint. Compare distributed storage, validation and MVCC'],
['Map 3 sector use cases|Explain 3 Python components|Analyse one privacy and ethics case|Sketch the data science lifecycle','List analytics stages for a sales dataset|Calculate 4 EDA statistics including range and variance|Plot a histogram and box plot|Write 2 conclusions and one prediction','Define a retention target|Generate 5 customer features|Rank 4 features by relevance|Compare 2 feature selection algorithms','Match 4 charts to data types|Critique an industry dashboard|Plot a multivariate dataset|Write 3 insights from your chart'],
['Sketch lifecycle and roles. Classify 8 fields as structured, semi-structured or unstructured|Compute mean, median and standard deviation|Compare covariance and correlation|Compare normal, binomial and Poisson. Solve 2 distribution questions','Write a loop and 2 Python functions|Filter a list and count with a dictionary|Use tuples, lists, sets and dictionaries. Read CSV and write JSON|Build a 4-cell Jupyter notebook','Slice and broadcast NumPy arrays|Clean and group a Pandas DataFrame|Plot a histogram, pairplot and heatmap using Matplotlib and Seaborn|Build a scikit-learn preprocessing example','Audit nulls and duplicate rows|Detect outliers with IQR|Encode categories and standardize 2 columns|Compare feature selection with PCA']]
const label={Algorithms:'DAA',Discrete:'Discrete Maths',DS:'Data Structures'},nice=k=>label[k]||k
const topics=Object.fromEntries(Object.entries(matrix).map(([k,v])=>[k,v.map(x=>x[0])]))
const calendar=new Map(),checks=[],exercise=Array.from({length:241},()=>[])
lectures.forEach((vs,i)=>vs.forEach(v=>calendar.set(v[1],[i+1,v])))
for(const [k,ms] of Object.entries(matrix))ms.forEach(([title,task,ids],i)=>{
 const due=Math.max(...ids.map(id=>calendar.get(id)[0]))
 checks.push({k,title,task,ids,due,key:'m2_'+k+i})
})
for(const c of checks.slice().sort((a,b)=>b.due-a.due)){
 let d=c.due
 while(exercise[d].length&&d<160)d++
 if(c.due<=30 && d>30 && ['COA','Algorithms','DBMS'].includes(c.k))d=c.due
 exercise[d].push(c)
}
const ga=['Correct 6 errors in articles, agreement and prepositions','Read a passage, justify 3 answers and order 4 sentences','Record 5 idioms. Use each in a new sentence','Estimate shares from a pie chart and a table. Read a contour plot','Solve 4 ratios and successive percentage changes','Simplify 3 logarithms and 2 exponent problems','Complete 4 series and explain their rules','Count 3 arrangements with repetition and 2 selections','Compare areas, surface area and volume after scaling','Calculate an average, variance and conditional probability','Test 3 syllogisms with counterexamples','Solve 3 analogies and infer 2 numerical rules','Mirror, rotate and translate an asymmetric figure','Fold a square twice and predict the cut pattern. Assemble a cube net']
const drills=['Construct an ER diagram with a weak entity and convert it to relations','Draw a 4-bit ripple adder and show the critical carry path','Prove merge sort time and total peak extra space','Write a query using division, then translate it to SQL','Draw a forwarding pipeline and count bubbles','Contrast greedy and DP on the same 3-item knapsack']
const reviewSet=checks.slice().sort((a,b)=>a.due-b.due)
const papers=links.Mocks.filter(x=>x[1].includes('/exam/'))
const pyq='https://practicepaper.in/gate-cse/topic-wise-practice-of-gate-cse-previous-year-papers'
const writtenCases={
 0:[
 ['Maximise 4x + 3y with 2x + y ≤ 8, x + 2y ≤ 10 and x,y ≥ 0. Graph the region, list vertices and find the optimum','Minimise x + 2y with x + y ≥ 4, x + 3y ≥ 6 and x,y ≥ 0. Write both Big M and phase I objectives. Identify surplus and artificial variables'],
 ['Costs [[2,4,6],[5,3,2]], supply [20,30], demand [10,15,20]. Balance with a dummy destination, make a northwest allocation and compute cost','Use Hungarian reduction on costs [[4,1,3],[2,0,5],[3,2,2]]. Give the worker–job pairs and minimum cost'],
 ['For row payoffs [[4,2],[5,3]] and [[3,0],[1,2]], compare maximin and minimax. Find the saddle point or solve for mixed probabilities and game value','A takes 2 days. B and C follow A and take 4 and 3 days. D follows both and takes 2 days. Draw the network, find earliest and latest starts, slack and critical path'],
 ['An M/M/1 desk receives 6 people per hour and serves 10 per hour. Draw transitions and compute utilisation, L, Lq, W and Wq with units','Limit that desk to three people including service. Draw states 0–3, normalise their probabilities, calculate blocking probability and compare throughput with unlimited capacity']],
 4:[
 ['For hospital triage, loan approval and retail demand, write one decision, two input fields and one measurable outcome each','A college shares attendance, names and health records to predict dropout. Identify two risks, remove unnecessary fields and propose two safeguards'],
 ['Daily orders are 2,3,3,4,5,5,6,20. State an analysis question, list the analysis stages, then compute mean, median, range and population variance','For those orders draw a histogram with width 5 starting at 0 and a box plot using median-of-halves quartiles. Flag 1.5 IQR outliers and write two observations'],
 ['Predict whether a customer buys again in the next 30 days. Set a cutoff date and define the label and five features known at cutoff','Rank days since purchase, previous spend, previous visits and next-month spend. Remove leakage and explain one filter and one wrapper method'],
 ['Choose and justify one chart each for sales trends, regional totals, order size distribution and price versus demand','Plot (price, sales, region) for (2,10,N), (3,8,N), (4,6,N), (2,8,S), (3,7,S), (4,5,S). Label axes, distinguish regions and state two observations without assuming causation']],
 5:[
 ['Sketch a project lifecycle with roles. Classify an SQL table, CSV table, JSON record, XML document, photo, voice message, email body and video by structure','For x = [1,2,3,4] and y = [2,4,6,8] calculate population covariance and correlation. Double y and explain which statistic changes'],
 ['For [2,5,2,7,5,8] write Python functions to filter values above 3 and count frequencies with a loop. Show both outputs','Create a CSV with rows (Ana,8), (Raj,6), (Ana,9) and headers name,score. Read it, group scores by name and write JSON. Print the unique names'],
 ['Reshape 1 through 12 into a 3×4 NumPy array. Slice the last two columns and broadcast subtraction of the four column means. Show shapes and outputs','Build a DataFrame with x=[1,2,3,4,5], y=[2,4,5,8,9], z=[5,3,4,2,1]. Plot an x histogram, pairplot and correlation heatmap. Explain the strongest pair'],
 ['Audit rows (A,2,10), (A,2,10), (B,null,20), (A,4,30), (B,6,200) as region,qty,price. Deduplicate, median-fill qty and show missing counts before and after','One-hot encode region and standardise qty and price in the cleaned table. Report the resulting columns and check both scaled means']]
}
function plan(n){
 const out=[],vs=lectures[n-1], put=(id,title,sub,min,res,url)=>out.push({id:'p2_'+id,title,sub,time:min+' min',res,url}),used=()=>out.reduce((m,t)=>m+parseInt(t.time),0)
 for(let [k,id,t,s,g,j] of vs){
  let w=Math.ceil(s/120),nt=Math.max(1,Math.ceil(s/480))
  let code=g==='Supplement'?'Supplement':(g===k?'Video':g)+' #'+j
  if(k==='TOC'&&j===43)code='Lecture 41'
  out.push({id:'v'+id,res:k,title:nice(k)+' · '+code,sub:t.replaceAll('|','·')+'|'+w+' min at 2× · then '+nt+' min notes. Write the key rule and one example.'+(g==='Supplement'?' Outside Anjali PDF. You may use your own notes for this topic.':''),time:w+nt+' min',url:'https://www.youtube.com/watch?v='+id})
 }
 if([31,32,91,92].includes(n)){
  const u=n===31?0:n===32?1:n===91?2:3
  for(let j=0;j<6;j++){
   const pair=writtenCases[j]?.[u],questions=pair?[pair[0],null,pair[1]]:units4[j][u].split('|')
   const steps=['Without notes · 15 min. '+questions[0]+'.','Without notes · 15 min. '+questions[2]+'.','Check both answers for 5 min. Circle one mistake or write why your method works.']
   put('unit'+j,names[j]+' · Unit '+(u+1)+' written check',steps.join('|'),35,core[j])
   Object.assign(out.at(-1),{steps,unit:u+1,exam:true})
  }
  put('correction','Mark all six papers','Compare each answer with class notes. Log two mistakes per weak paper. Rewrite the lowest scoring answer.',55,'log')
 }else if(n<=90){
  const u=n<=16?0:n<=30?1:n<=62?2:3,b=n-[1,17,33,63][u],j=[0,5,4][b%3],idx=Math.floor(b/3)
  const [topic,...steps]=semesterLessons[n]
  const size=[ [6,5,5],[5,5,4],[10,10,10],[10,9,9] ][u][[0,5,4].indexOf(j)]
  const course={0:'OR',4:'Intro to Data Science',5:'Data Science & Analytics using Python'}[j]
  put('sem',course+' · '+topic,steps.join('|'),n<=30?40:30,core[j])
  Object.assign(out.at(-1),{steps,unit:u+1,part:idx+1,parts:size})
  if(n>32&&b%3===1&&used()<217)put('write',names[1+Math.floor(b/3)%3]+' · written practice',units4[1+Math.floor(b/3)%3][u].split('|')[Math.floor(b/9)%4]+'. Write a labelled 5-mark answer.',15,core[1+Math.floor(b/3)%3])
 }else if(n<=160){
  const g=checks.filter(c=>c.k==='Aptitude')[[0,1,1,2,3,3,3,4,4,4,5,5,6,6][(n-93)%ga.length]];put('ga','General Aptitude · timed drill',ga[(n-93)%ga.length]+'. Use a fresh set. Check answers and record accuracy.',25,'Aptitude',g.practiceUrl);out.at(-1).refs=practiceRefs([g])
 }else if(n<=190){
  let part=reviewSet.slice(Math.floor((n-161)*checks.length/30),Math.floor((n-160)*checks.length/30))
  for(const c of part)put(c.key,nice(c.k)+' · '+c.title,c.task+' Then solve 5 topic PYQs without notes. Mark mastery only at 4/5 or better.',Math.floor(165/part.length),c.k,c.practiceUrl)
  put('test','Mixed sectional · 15 questions','Take 5 unseen problems per topic above, alternating subjects to reach 15. Use a timer and score guesses separately.',55,'test',pyq)
  out.at(-1).refs=practiceRefs(part);out.at(-1).url=out.at(-1).refs[0].practiceUrl
  put('fix','Review and log','Redo every wrong or guessed question. Log the score and schedule a fresh attempt in 7 study days.',45,'log')
 }else{
  let i=Math.floor((n-191)/3),mode=(n-191)%3,p=papers[i],label=p[1].split('/').pop().replaceAll('-',' ')
  if(!mode){
   put('mock','Full mock '+(i+1)+' · '+label,'One uninterrupted sitting. No notes. If attempted earlier or unavailable, use an unseen official CS paper from Resources.',180,'test',p[1])
   put('log','Record marks and attempts','Log net score, accuracy, unattempted marks and time spent per section. Flag every guess.',30,'log')
   put('audit','Start error review','Classify each loss as concept, calculation, reading or time. Redo the three costliest errors.',60)
  }else if(mode===1){
   put('retry','Blind retry · mock '+(i+1),'Reattempt all incorrect and skipped questions from '+label+' before checking solutions.',105,'test',p[1])
   put('repair','Repair the two weakest topics','Reopen the linked lectures in Progress. Write one counterexample per mistake and solve 5 unseen questions per topic.',105,'test',pyq)
   put('recap','Rebuild the formula sheet','Recall 12 facts without notes. Update the error log and set a reattempt day.',50,'log')
  }else{
   const set=[0,1,2].map(j=>checks[(i*5+j*17)%checks.length])
   set.forEach(c=>put(c.key,nice(c.k)+' · '+c.title,c.task+' Then attempt 6 fresh questions from the same topic.',60,c.k,c.practiceUrl))
   put('weak','Timed weakness retest','Take 12 unseen questions across your two lowest-scoring topics. Record accuracy and redo guessed items.',85,'test',pyq)
  }
 }
 if(!vs.length)exercise[n].forEach(c=>put(c.key,nice(c.k)+' · '+c.title,c.task,15))
 if(vs.length){
  const refs=related(vs),focus=[...new Set(refs.map(c=>nice(c.k)))]
  const due=exercise[n]
  due.forEach(c=>put(c.key,nice(c.k)+' · '+c.title,c.task,15))
  const old=[1,7,30].filter(i=>i<n).map(i=>'D'+(n-i)+' '+(lectures[n-i-1][0]?.[2].split('|')[0].slice(0,48)||'exam mistakes'))
  put('recall','Recall · notes closed',n===1?'Draw two DFAs. Test 3 accepted and 3 rejected strings per machine.':old.join(' · ')+'. Rebuild one rule and example per day. Check against notes.',15)
  const test=n%7===0,minutes=Math.max(20,Math.min(85,270-used())),num=Math.floor(minutes/5)
  put('pyq', (test?'Weekly test · ':'Practice · ')+num+' PYQs',focus.join(' / ')+'. '+(test?'Mix the last 7 days. Time the attempt. ':'Use today’s lecture topics in order. ')+ 'Keep 2021–24 papers fresh for mocks. Use earlier unseen questions first. Open the PracticePaper chapters below. Split the total across the chapters. Skip 2025–26 as well if reserving them for mocks. If short, redo flagged ones. Check solutions and log correct / attempted in Progress.',minutes,'test',refs[0].practiceUrl);out.at(-1).refs=refs
  if(used()<240)put('extra','Written recall',n<=30?'Redo two examples from '+focus[0]+' · '+refs[0].ref+' and explain each step in a 5-mark answer.':'Redo the two hardest examples from today. Derive each step, then verify with the lecture.',255-used())
 }
 db.weak.forEach(([t,d,b],i)=>{if(+d===n&&!b)put('weak'+t,'Retry · '+t,'Solve three fresh questions and record the error pattern.',15)})
 for(const t of out){
  const c=byTask.get(t.id)
  if(c){t.refs=practiceRefs([c]);t.url=c.practiceUrl}
 }
 return out.concat(db.extra[n]||[])
}

// Chapter paths from PracticePaper's GATE CSE topic directory.
// Use the broader subject when a dedicated chapter is unavailable.
const ppPath={
 "7": "asymptotic-notation",
 "8": "recurrence-relation",
 "9": "divide-and-conquer",
 "10": "sorting",
 "11": "greedy-technique",
 "12": "minimum-spanning-tree",
 "13": "shortest-path",
 "14": "graph-traversal",
 "15": "dynamic-programming",
 "16": "algorithm",
 "17": "array",
 "18": "link-list",
 "19": "stack",
 "20": "queue",
 "21": "binary-tree",
 "22": "binary-search-tree",
 "23": "avl-tree",
 "24": "b-tree",
 "25": "b-plus-tree",
 "26": "heap-tree",
 "27": "n-ary-tree",
 "28": "hashing",
 "29": "data-structure",
 "30": "arithmetic-operation",
 "31": "conditional-statement",
 "32": "loop",
 "33": "array-and-pointer",
 "34": "function",
 "35": "c-programming",
 "36": "lexical-analysis",
 "37": "parsing",
 "38": "syntax-directed-translation",
 "39": "intermediate-code-generation",
 "40": "runtime-environment",
 "41": "matching",
 "42": "compiler-design",
 "43": "regular-expression",
 "44": "regular-grammar",
 "45": "regular-language",
 "46": "finite-automata",
 "47": "context-free-grammar",
 "48": "context-free-language",
 "49": "push-down-automata",
 "50": "recursive-language",
 "51": "turing-machine",
 "52": "undecidability",
 "53": "theory-of-computation",
 "54": "process",
 "55": "cpu-scheduling",
 "56": "process-synchronization",
 "57": "deadlock",
 "58": "memory-management",
 "59": "file-systems",
 "60": "disk-scheduling",
 "61": "system-call",
 "62": "thread",
 "63": "operating-system",
 "64": "osi-layer",
 "66": "data-link-layer",
 "67": "network-layer-protocol",
 "68": "transport-layer-protocol",
 "69": "application-layer-protocols",
 "71": "computer-network",
 "72": "machine-instruction",
 "73": "addressing-modes",
 "74": "alu-data-path-and-control-unit",
 "75": "io-interface",
 "76": "interrupt",
 "77": "pipeline-processor",
 "78": "cache-memory",
 "79": "secondary-storage",
 "80": "memory-chip-design",
 "81": "computer-organization",
 "82": "er-model",
 "83": "relational-schema",
 "84": "relational-algebra",
 "85": "normal-form",
 "86": "transaction",
 "87": "integrity-constraints",
 "88": "sql",
 "89": "tuple-calculus",
 "90": "file-system",
 "91": "database-management-system",
 "92": "propositional-logic",
 "93": "set-theory",
 "94": "relation",
 "95": "functions",
 "96": "lattice",
 "97": "group-theory",
 "98": "graph-theory",
 "100": "combination",
 "101": "probability-theory",
 "102": "recurrence",
 "103": "discrete-mathematics",
 "104": "number-system",
 "105": "boolean-algebra",
 "106": "combinational-circuit",
 "107": "sequential-circuit",
 "108": "digital-logic",
 "109": "linear-algebra",
 "110": "calculus",
 "114": "general-aptitude",
 "115": "numerical-ability",
 "116": "verbal-ability"
}
const ppGroups={
 Algorithms:[7,[9,8],[10,16],28,11,15,14,12,13],
 COA:[[72,73],74,74,[80,79],78,[75,76],77],
 DBMS:[[82,83],87,[84,89],88,85,[90,24,25],86],
 TOC:[[46,43],45,[47,48],[49,48],51,[52,50]],
 DLD:[105,104,105,106,107],
 C:[[30,31,32],33,34],
 DS:[[17,18],[19,20],[21,22],26,14],
 Discrete:[92,[93,94,95],96,97,98,100,102],
 OS:[[54,61,62],[55,60],56,57,58,59],
 CD:[[36,37],38,[40,39],42],
 CN:[64,66,67,67,68,69],
 Algebra:[109,109,109],Probability:[101,101,101,115],
 Calculus:[110,110,110],Aptitude:[116,116,115,115,115,114,114]
}
const subjectSets={Algorithms:16,COA:81,DBMS:91,TOC:53,DLD:108,C:35,DS:29,Discrete:103,OS:63,CD:42,CN:71,Algebra:109,Probability:101,Calculus:110,Aptitude:114}
const ppNames={16:'Algorithms (mixed)',29:'Data Structures (mixed)',35:'C (mixed)',42:'Compiler Design (mixed)',53:'TOC (mixed)',63:'OS (mixed)',71:'Networks (mixed)',81:'COA (mixed)',91:'DBMS (mixed)',103:'Discrete (mixed)',108:'Digital Logic (mixed)',114:'General Aptitude (mixed)',74:'ALU, datapath & control',75:'I/O interface',82:'ER model',88:'SQL',90:'File organisation & indexing',25:'B+ tree',64:'OSI layers',55:'CPU scheduling'}
function chapter(k,num){
 const slug=ppPath[num]
 const ref=ppNames[num]||slug.replaceAll('-',' ').replace(/^./,s=>s.toUpperCase())
 return {k,ref,practiceUrl:'https://practicepaper.in/gate-cse/'+slug}
}
const byTask=new Map()
for(const c of checks){
 const nums=ppGroups[c.k][topics[c.k].indexOf(c.title)]
 c.chapters=[nums].flat().map(i=>chapter(c.k,i))
 Object.assign(c,c.chapters[0])
 byTask.set('p2_'+c.key,c)
}
function uniqueChapters(arr){return [...new Map(arr.map(x=>[x.practiceUrl,x])).values()]}
function practiceRefs(cs){return uniqueChapters(cs.flatMap(c=>c.chapters))}
for(const [k,n] of Object.entries(subjectSets)){
 const list=links[k]=links[k].filter(([,url])=>!url.includes('GO-PDFs')&&!/\.pdf(?:[?#]|$)/i.test(url))
 const all=uniqueChapters([chapter(k,n),...practiceRefs(checks.filter(c=>c.k===k))])
 list.unshift(...all.map(c=>['PracticePaper · '+c.ref,c.practiceUrl]))
}
// Select by the actual lecture. A day may cover several chapters of one subject.
function related(vs){
 const refs=[]
 for(const [k,id,title,,source,j] of vs){
  const add=num=>refs.push(chapter(k,num))
  if(source==='TOC'){
   add(j===49?43:j<=53?45:j<=63?43:j<=71?45:j<=80?47:j<=90?49:j<=96?48:j<=108?51:j<=114?50:j<141?53:52)
   continue
  }
  if(source==='DBMS'){
   add(j<=5||j===27?82:j===6?83:j<=12?85:j<=22?88:j<=26?84:j<=36?86:j<=38?90:j<=43?24:j===44?25:91)
   continue
  }
  if(source==='COA'){
   add(j===2||j===3?104:j>=10&&j<=12?73:j===6||j===14||j===15||j===16?74:j<=17?72:j===20?76:j<=22?75:j<=28?80:j<=41||j>=59?78:j<=45||j===47?79:j<=56?77:81)
   continue
  }
  if(source==='Algorithms'){
   add(j<=16||j===78?7:j===17?12:j===18||j===38?9:j<=29?8:j<=31?16:j===32?26:j<=37?10:j<=43?11:j===44?12:[45,49,53,80].includes(j)?13:j<=60||j===122?15:j===61||j===81?14:j===77?24:j===79?28:j===82?34:j===83?17:16)
   continue
  }
  if(source==='DS'){add(j<=4?7:j<=10?17:j<=14?18:j<=16?20:j<=22?19:j<=28?21:j<=33?22:j<=36?23:j<=38?26:14);continue}
  if(source==='C'){add(j<=3?30:j===4?32:j===5?31:j<=10?33:j<=17?34:j<=22?33:j<=25?35:j<=30?34:j===31?32:j<=35?33:j<=38?34:35);continue}
  if(source==='OS'){add(j<=5?54:j<=13?55:j===14?62:j<=22?56:j<=28?57:j===29?61:j<=45?58:j===50?60:59);continue}
  if(source==='CD'){add(j<=4?42:j===5?36:j<=19?37:j<=23?38:j<=28?39:j===29?40:42);continue}
  if(source==='CN'){add(j<=35?64:j<=117?66:j<=158?67:j<=191?68:69);continue}
  if(source==='Set'){add(j<=12?93:j<=22?94:96);continue}
  if(source==='rDiscrete'){add(j===7?95:92);continue}
  if(source==='Count'){add(j>=40&&j<=52?102:100);continue}
  if(source==='Graph'){add(98);continue}
  if(source==='Group'){add(97);continue}
  if(source==='Rec'){add(102);continue}
  if(source==='Supplement'&&k==='DBMS'){add(j===1?89:87);continue}
  if(source==='Supplement'&&k==='Algorithms'){add(j===11?10:7);continue}
  const c=checks.find(c=>c.k===k&&c.ids.includes(id))
  if(c)refs.push(c.chapters[0]);else add(subjectSets[k])
 }
 return uniqueChapters(refs)
}
