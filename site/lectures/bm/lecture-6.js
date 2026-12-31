/*
NARRATION SCRIPT — Unit 10 — Lecture 6: Hormones & Exercise Highlights
Cue 1 (0 s):
Section 10.6 covers hormones, intercellular messengers made by endocrine glands and poured directly into the bloodstream. Chemically, they are steroids like estrogens and androgens, polypeptides like insulin and endorphins, or amino acid derivatives like epinephrine and norepinephrine. Insulin lowers high blood glucose, while glucagon raises it; together they balance blood sugar. Epinephrine and norepinephrine mediate stress responses, while growth and sex hormones guide growth. Thyroxine, made in the thyroid gland, is an iodinated derivative of tyrosine. Low thyroxine causes hypothyroidism with lethargy and obesity; high thyroxine causes hyperthyroidism. Low dietary iodine causes hypothyroidism and thyroid enlargement, prevented by adding sodium iodide to iodised table salt.
Cue 2 (46 s):
Finally, steroid hormones from the adrenal cortex and gonads. The adrenal cortex secretes glucocorticoids, regulating carbohydrate metabolism, inflammation, and stress, and mineralocorticoids, regulating water and salt excretion by the kidneys. Adrenal cortex failure causes Addison disease with hypoglycemia, weakness, and stress susceptibility, which is fatal without both hormones. Gonads secrete testosterone in males for deep voice and facial hair, estradiol in females for female characteristics and menstrual cycle, and progesterone to prepare the uterus for implanting a fertilised egg. Keep these Exercise highlights sharp: reducing sugars reduce Fehling and Tollens; starch has alpha linkages while cellulose has beta linkages; glycogen is animal starch; D N A is double-stranded with deoxyribose and thymine, while R N A is single-stranded with ribose and uracil!
*/
registerLecture({
title: "Unit 10 — Lecture 6: Hormones & Exercise Highlights",
audioSrc: "",
totalDuration: 96,
camCues: [
{ t: 0, cx: 6550, cy: 3400, w: 1120, h: 620, caption: "10.6 Hormones (Part 1): Steroids, Polypeptides, Amino acid derivatives; Insulin vs Glucagon; Thyroxine (tyrosine + NaI iodised salt)." },
{ t: 46, cx: 8500, cy: 3400, w: 1120, h: 620, caption: "10.6 Hormones (Part 2): Adrenal cortex (Addison's disease!), Gonads (Testosterone, Estradiol, Progesterone) & Exercise Recap (10.1–10.25)." }
],
build({ handLine, handDoubleLine, handArrow, handBenzene, handCyclohexane, handCyclohexene, handCircle, handHighlight, handBox, handText }) {
handHighlight(6170, 3154, 760, 0.3, 0.8, "#fde047");
handText(6550, 3128, "10.6 Hormones (Part 1)", 0.2, 2, {"size": 44, "title": true, "align": "center"});
handText(6030, 3198, "<b>Intercellular messengers</b> from endocrine glands directly into bloodstream", 3, 4.8, {"size": 25, "color": "#185a94"});
handText(6030, 3252, "• <b>Steroids:</b> estrogens, androgens   |   • <b>Polypeptides:</b> insulin, endorphins", 8.8, 5.2, {"size": 24});
handText(6030, 3305, "• <b>Amino acid derivatives:</b> epinephrine &amp; norepinephrine (mediate external stimuli)", 14.8, 5.2, {"size": 24});
handText(6030, 3362, "<b>Blood Glucose Balance:</b> <b>Insulin</b> (lowers sugar)  vs  <b>Glucagon</b> (raises sugar)", 20.8, 5.6, {"size": 25, "color": "#1d6f42"});
handText(6030, 3420, "<b>Thyroxine</b> (thyroid gland): iodinated derivative of amino acid <b>Tyrosine</b>", 27.2, 5.4, {"size": 25, "color": "#185a94"});
handText(6030, 3475, "Low thyroxine → <b>Hypothyroidism</b> (lethargy, obesity)  |  High → Hyperthyroidism", 33.4, 5.4, {"size": 24, "color": "#b8252a"});
handText(6030, 3530, "Low dietary iodine → goitre/enlarged thyroid → fixed by <b>NaI</b> ('Iodised' salt)", 39.5, 5.2, {"size": 24, "color": "#1d6f42"});

handHighlight(8130, 3154, 740, 46.3, 0.8, "#fde047");
handText(8500, 3128, "Hormones (Part 2) & Exercise Recap", 46.2, 2.2, {"size": 44, "title": true, "align": "center"});
handText(7980, 3198, "<b>Adrenal cortex:</b> Glucocorticoids (carbs, inflammation, stress) &amp; Mineralocorticoids (water/salt)", 49, 6.2, {"size": 24, "color": "#185a94"});
handText(7980, 3252, "<b>TRAP:</b> Adrenal malfunction → <b>Addison's disease</b> (hypoglycemia, weakness; fatal untreated!)", 56.2, 6.2, {"size": 24, "color": "#b8252a"});
handText(7980, 3308, "<b>Testosterone</b> (male traits)  |  <b>Estradiol</b> (female traits/menstrual)  |  <b>Progesterone</b> (implantation)", 63.5, 6.2, {"size": 24, "color": "#1d6f42"});
handBox(7980, 3370, 1040, 200, 70.5, 1, {"color": "#185a94", "width": 2});
handText(8000, 3388, "<b>Exercises 10.1–10.25 Key Checks:</b> Starch (α-Glc) vs Cellulose (β-Glc); Glycogen = animal starch", 72.5, 5.8, {"size": 24});
handText(8000, 3440, "D-Glc + HI → n-hexane | + Br<sub>2</sub> water → Gluconic acid | + HNO<sub>3</sub> → Saccharic acid", 79, 5.2, {"size": 24, "color": "#1d6f42"});
handText(8000, 3492, "DNA (double strand, deoxyribose, T) vs RNA (single strand, ribose, U); Vit K = clotting!", 85, 4.8, {"size": 24, "color": "#b8252a"});

}
});
