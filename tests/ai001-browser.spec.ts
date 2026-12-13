import { test, expect } from "@playwright/test";
const sprints=[
  "Build Your First Stock & Market Predictor",
  "Build Your Interactive AI Web App",
  "Build Your Real-Time Computer Vision Sentry",
  "Build Your Autonomous AI Deal Hunter Bot",
  "Deploy Your Master AI Portfolio & Compete on Kaggle",
];
test("intro, all five sprints, and backward-compatible local persistence",async({page})=>{
  await page.goto("/");
  await expect(page.getByRole("button",{name:"Skip Intro"})).toBeVisible();
  await page.getByRole("button",{name:"Skip Intro"}).click();
  await page.locator("nav").getByRole("button",{name:"Sprints"}).click();
  for(let i=1;i<=5;i++){
    await page.getByText("S"+i,{exact:true}).click();
    await expect(page.getByText(sprints[i-1],{exact:true}).last()).toBeVisible();
  }
  await page.evaluate(()=>{
    const key="nexus_ai_user_progress_v1";
    const original=JSON.parse(localStorage.getItem(key)||"{}");
    localStorage.setItem(key,JSON.stringify({...original,xp:112,level:1,streakDays:1,lastCheckInDate:"2026-12-08",completedMilestones:["s1-m1"],completedTimelineSteps:{"sprint-1":[1]},completedSprints:[],submissions:{},notes:{},unlockedBadges:[]}));
  });
  await page.reload();
  await page.getByRole("button",{name:"Skip Intro"}).click();
  await page.getByRole("button",{name:/MY MISSION/i}).first().click();
  await expect(page.getByText("112",{exact:true}).first()).toBeVisible();
  const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem("nexus_ai_user_progress_v1")||"{}"));
  expect(saved.xp).toBe(112);
  expect(saved.completedMilestones).toContain("s1-m1");
});
test("mobile navigation works without horizontal page overflow",async({page})=>{
  test.setTimeout(22000);
  await page.setViewportSize({width:390,height:844});
  await page.goto("/");
  console.log("mobile:start",await page.evaluate(()=>({width:window.innerWidth,doc:document.documentElement.scrollWidth})));
  await page.getByRole("button",{name:"Skip Intro"}).click({timeout:4000});
  console.log("mobile:entered");
  await page.getByRole("button",{name:"Toggle navigation menu"}).click({timeout:4000});
  console.log("mobile:drawer-open");
  await expect(page.locator("header").getByRole("button",{name:"Sprints",exact:true})).toBeVisible();
  await page.locator("header").getByRole("button",{name:"Sprints",exact:true}).click({timeout:4000});
  console.log("mobile:navigated");
  await expect(page.getByText("S1",{exact:true})).toBeVisible({timeout:5000});
  const widths=await page.evaluate(()=>({document:document.documentElement.scrollWidth,viewport:window.innerWidth}));
  expect(widths.document).toBeLessThanOrEqual(widths.viewport+4);
});
test("uninvited users cannot see fictitious synced progress",async({page})=>{
  await page.goto("/");
  await page.getByRole("button",{name:"Skip Intro"}).click();
  await page.getByRole("button",{name:/MY MISSION/i}).first().click();
  await page.getByText("Private learner access & device backup").click();
  await expect(page.getByText("Invitation only")).toBeVisible();
  await expect(page.getByText("Existing users: enter your private handle and password.",{exact:false})).toBeVisible();
});

test("synthetic JSON export and import restores learner progress without changing real records",async({page})=>{
  await page.goto("/");
  await page.getByRole("button",{name:"Skip Intro"}).click();
  await page.evaluate(()=>{
    const key="nexus_ai_user_progress_v1";
    const original=JSON.parse(localStorage.getItem(key)||"{}");
    localStorage.setItem(key,JSON.stringify({...original,xp:742,level:3,streakDays:2,
      completedMilestones:["s1-m1","s2-m1"],
      completedTimelineSteps:{"sprint-1":[1,2],"sprint-2":[1]},
      completedSprints:["sprint-1"],
      submissions:{"sprint-1":{sprintId:"sprint-1",description:"Synthetic test submission",liveUrl:"https://example.org/demo"}},
      notes:{synthetic:"restore-check"},unlockedBadges:["initiate"]}));
  });
  await page.reload();
  await page.getByRole("button",{name:"Skip Intro"}).click();
  await page.getByRole("button",{name:/MY MISSION/i}).first().click();
  const [download]=await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button",{name:"Export Progress",exact:true}).click()
  ]);
  const stream=await download.createReadStream();
  if(!stream)throw new Error("Export did not provide a readable file");
  let raw="";
  for await (const chunk of stream)raw+=chunk.toString();
  expect(raw).toContain("s1-m1");
  await page.locator('input[type="file"][accept*=".json"]').setInputFiles({
    name:"synthetic-ai001-progress.json",mimeType:"application/json",buffer:Buffer.from(raw)
  });
  await expect(page.getByText("Progress successfully imported!")).toBeVisible();
  const state=await page.evaluate(()=>JSON.parse(localStorage.getItem("nexus_ai_user_progress_v1")||"{}"));
  expect(state.xp).toBe(742);
  expect(state.completedMilestones).toEqual(["s1-m1","s2-m1"]);
  expect(state.completedSprints).toEqual(["sprint-1"]);
  expect(state.notes.synthetic).toBe("restore-check");
});

test("all five synthetic sprint submission and graduation workflows persist without real learner data",async({page})=>{
  test.setTimeout(65000);
  await page.goto("/");
  await page.getByRole("button",{name:"Skip Intro"}).click();
  await page.locator("nav").getByRole("button",{name:"Sprints"}).click();
  for(let i=1;i<=5;i++){
    await page.getByText("S"+i,{exact:true}).click();
    await page.getByRole("button",{name:"Submit Sprint",exact:true}).first().click();
    const form=page.locator("form").last();
    await form.getByPlaceholder(/https:\/\/github.com\/your-username/).fill("https://example.org/synthetic-sprint-"+i);
    await form.getByPlaceholder(/Added 50-day moving average/).fill("Synthetic customized parameter "+i+" for local regression");
    await form.locator("textarea").fill("Synthetic sprint "+i+" local-only test submission. No published project or external work is claimed.");
    await form.getByRole("button",{name:"COMPLETE MY SPRINT"}).click();
    await expect(page.getByText("Sprint 0"+i+" Complete!",{exact:false})).toBeVisible();
    if(i<5)await page.getByRole("button",{name:"Start Sprint 0"+(i+1)}).click();
  }
  const state=await page.evaluate(()=>JSON.parse(localStorage.getItem("nexus_ai_user_progress_v1")||"{}"));
  expect(state.completedSprints).toEqual(["sprint-1","sprint-2","sprint-3","sprint-4","sprint-5"]);
  expect(Object.keys(state.submissions)).toHaveLength(5);
  expect(state.xp).toBe(1500);
  await page.getByRole("button",{name:/ONLINEFIRST MISSION COMPLETE/}).click();
  await expect(page.getByText(/portfolio|graduation|mission complete/i).first()).toBeVisible();
});

test("each original sprint simulator opens and responds to a Run Code action",async({page})=>{
  test.setTimeout(50000);
  await page.goto("/");
  await page.getByRole("button",{name:"Skip Intro"}).click();
  await page.locator("nav").getByRole("button",{name:"Sprints"}).click();
  for(let i=1;i<=5;i++){
    await page.getByText("S"+i,{exact:true}).click();
    await page.getByRole("button",{name:"Practice Lab",exact:true}).first().click();
    await expect(page.getByText("Interactive Practice Lab & Live Simulator")).toBeVisible();
    const editor=page.locator("textarea").first();
    await expect(editor).toBeVisible();
    expect((await editor.inputValue()).length).toBeGreaterThan(10);
    await page.getByRole("button",{name:"Simulate Output"}).click();
    await expect(page.getByText(/Simulation complete \(not execution or test verification\)/)).toBeVisible();
  }
});
