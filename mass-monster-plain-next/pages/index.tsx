
import React from 'react';

type Variant = { label: "Machine" | "Free Weights"; nameEN: string; nameHE: string; video: string };
type Exercise = { baseEN: string; baseHE: string; sets: string; reps: string; rest?: string; technique?: string; variants?: Variant[] };
type DayPlan = { title: string; warmup: Exercise[]; blocks: { heading: string; exercises: Exercise[] }[]; finisher?: Exercise[] };

const yt = (q: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q + " exercise machine form")}`;
const enhe = (en:string, he:string) => ({ en, he, video: yt(en) });

function pair(mEN:string, mHE:string, fEN:string, fHE:string): Variant[] {
  return [
    { label:"Machine", nameEN:mEN, nameHE:mHE, video: yt(mEN) },
    { label:"Free Weights", nameEN:fEN, nameHE:fHE, video: yt(fEN) },
  ];
}

// Minimal sample of your full plan (can be extended 1:1)
const beginner: DayPlan[] = [
  {
    title: "Day 1 — Chest + Biceps",
    warmup: [
      { baseEN:"Incline Chest Press warm-up", baseHE:"חימום לחיצת חזה שיפוע", sets:"2", reps:"15" }
    ],
    blocks: [{
      heading: "Chest",
      exercises: [
        { baseEN:"Incline Press", baseHE:"לחיצת שיפוע", sets:"4", reps:"10–12", rest:"90–120s",
          variants: pair("Incline Chest Press Machine","מכונת לחיצת חזה בשיפוע","Incline Dumbbell Press","לחיצת חזה בשיפוע דאמבלים") },
        { baseEN:"Flat Press", baseHE:"לחיצה שטוחה", sets:"3", reps:"10–12", rest:"90s",
          variants: pair("Flat Chest Press Machine","מכונת לחיצת חזה שטוחה","Flat Barbell Press","לחיצת חזה שטוחה מוט") },
        { baseEN:"Pec Deck / Fly", baseHE:"פאק דק / פליי", sets:"3", reps:"15–20", rest:"60s",
          variants: pair("Pec Deck (Machine Fly)","פאק דק (מכונה)","Dumbbell Fly (Flat/Incline)","פליי דאמבלים (שטוח/שיפוע)") },
      ]
    },
    {
      heading: "Biceps / Brachialis",
      exercises: [
        { baseEN:"Preacher Curl", baseHE:"פריצ׳ר קארל", sets:"3", reps:"10–12", rest:"75s",
          variants: pair("Preacher Curl Machine","מכונת פריצ׳ר","EZ-Bar Preacher (Bench)","פריצ׳ר EZ על ספסל") },
        { baseEN:"Hammer Curl", baseHE:"האמר קארל", sets:"3", reps:"12–15", rest:"60–75s",
          variants: pair("Cable Rope Hammer Curl","האמר חבל","Dumbbell Hammer Curl","האמר דאמבלים") },
      ]
    }],
  },
  {
    title: "Day 2 — Back + Triceps",
    warmup: [],
    blocks: [{
      heading: "Back (Width)",
      exercises: [
        { baseEN:"Lat Pulldown — Wide", baseHE:"משיכת עליון רחבה", sets:"4", reps:"10–12", rest:"90s",
          variants: pair("Lat Pulldown Machine","פולי עליון","Assisted Pull-up","מתח בסיוע") },
        { baseEN:"Seated Row", baseHE:"חתירה בישיבה", sets:"3", reps:"12–15", rest:"90s",
          variants: pair("Seated Row Machine","חתירה מכונה","One-Arm Dumbbell Row","חתירת דאמבל יד אחת") },
      ]
    },{
      heading: "Triceps",
      exercises: [
        { baseEN:"Rope Pushdown", baseHE:"פושדאון חבל", sets:"3", reps:"12–15", rest:"75s",
          variants: pair("Cable Rope Pushdown","פושדאון כבל","EZ-Bar Skull Crushers","סקאל קרשרס EZ") },
      ]
    }]
  }
];

const advanced: DayPlan[] = beginner; // placeholder — extend as needed
const pro: DayPlan[] = beginner;      // placeholder — extend as needed

function ExerciseRow({ ex }: { ex: Exercise }) {
  const vars = ex.variants ?? [];
  const [choice, setChoice] = React.useState<Variant>(vars[0] ?? {label:"Machine", nameEN:ex.baseEN, nameHE:ex.baseHE, video: yt(ex.baseEN)} as Variant);
  const [weight, setWeight] = React.useState("");
  return (
    <div className="row">
      <div>
        <div><b>{choice.nameEN}</b></div>
        <div className="small">{choice.nameHE}</div>
        <div className="small">
          <select className="select" value={choice.label} onChange={(e)=>{
            const nx = vars.find(v=>v.label===e.target.value as any) || vars[0];
            setChoice(nx);
          }}>
            {vars.map((v,i)=><option key={i} value={v.label}>{v.label}</option>)}
          </select>
          &nbsp; <a className="link" href={choice.video} target="_blank">Video</a>
        </div>
      </div>
      <div className="small">
        <div>Sets: <b>{ex.sets}</b></div>
        <div>Reps: <b>{ex.reps}</b></div>
        {ex.rest && <div>Rest: <b>{ex.rest}</b></div>}
        {ex.technique && <div className="small">{ex.technique}</div>}
      </div>
      <div><input className="input" placeholder="kg" value={weight} onChange={(e)=>setWeight(e.target.value)} /></div>
    </div>
  );
}

function DayCard({ plan }: { plan: DayPlan }) {
  return (
    <div className="card">
      <h3>{plan.title}</h3>
      <div className="section">
        {plan.warmup.length>0 && <div className="small" style={{marginBottom:8}}><span className="badge">Warm‑up</span></div>}
        {plan.warmup.map((ex,i)=><ExerciseRow key={i} ex={ex} />)}
        {plan.blocks.map((b,i)=>(
          <div key={i} style={{marginTop:8}}>
            <div className="small" style={{marginBottom:8}}><span className="badge">{b.heading}</span></div>
            {b.exercises.map((ex,j)=><ExerciseRow key={j} ex={ex} />)}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const [mainTab, setMainTab] = React.useState<"workouts"|"nutrition">("workouts");
  const [stage, setStage] = React.useState<"beginner"|"advanced"|"pro">("beginner");
  const data = stage==="beginner"? beginner : stage==="advanced"? advanced : pro;

  return (
    <main>
      <div className="container">
        <div className="header">
          <h1>Mass Monster • iPhone Training & Nutrition</h1>
          <div className="small">Light-only • EN UI • Exercise names EN + HE</div>
        </div>

        {/* Top tabs */}
        <div className="top-tabs" style={{marginTop:12}}>
          <div className={"tab " + (mainTab!=="workouts"?"inactive":"")} onClick={()=>setMainTab("workouts")}>Workouts</div>
          <div className={"tab " + (mainTab!=="nutrition"?"inactive":"")} onClick={()=>setMainTab("nutrition")}>Nutrition</div>
        </div>

        {mainTab==="workouts" && (
          <>
            <div className="sub-tabs">
              <div className={"tab " + (stage!=="beginner"?"inactive":"")} onClick={()=>setStage("beginner")}>Beginner (Now)</div>
              <div className={"tab " + (stage!=="advanced"?"inactive":"")} onClick={()=>setStage("advanced")}>Advanced (4m)</div>
              <div className={"tab " + (stage!=="pro"?"inactive":"")} onClick={()=>setStage("pro")}>Pro (12m+)</div>
            </div>
            <div>
              {data.map((d,i)=><DayCard key={i} plan={d} />)}
            </div>
          </>
        )}

        {mainTab==="nutrition" && (
          <div className="card"><h3>Nutrition (2 meals / day)</h3><div className="section small">
            Target examples: ~2000 kcal, ~200g protein; chicken/turkey/lean beef; rice/pasta/sweet potato; salads; tahini/olive oil. (No eggs/fish/avocado/eggplant.)
          </div></div>
        )}

        <div className="footer">Built for iPhone • Light only • Minimal build (no Tailwind)</div>
      </div>
    </main>
  );
}
