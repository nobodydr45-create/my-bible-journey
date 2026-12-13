"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

// Keep device-side preferences and drafts separate for every signed-in account.
function appStorageKey(key) {
  if (typeof window === "undefined") return key;
  const userId = window.localStorage.getItem("bible-active-user-id") || "guest";
  return `bible-user:${userId}:${key}`;
}
function appStorageGet(key) {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(appStorageKey(key));
}
function appStorageSet(key, value) {
  if (typeof window !== "undefined") window.localStorage.setItem(appStorageKey(key), value);
}
function appStorageRemove(key) {
  if (typeof window !== "undefined") window.localStorage.removeItem(appStorageKey(key));
}

const BIBLE_BOOKS = [["Genesis","genesis",50],["Exodus","exodus",40],["Leviticus","leviticus",27],["Numbers","numbers",36],["Deuteronomy","deuteronomy",34],["Joshua","joshua",24],["Judges","judges",21],["Ruth","ruth",4],["1 Samuel","1-samuel",31],["2 Samuel","2-samuel",24],["1 Kings","1-kings",22],["2 Kings","2-kings",25],["1 Chronicles","1-chronicles",29],["2 Chronicles","2-chronicles",36],["Ezra","ezra",10],["Nehemiah","nehemiah",13],["Esther","esther",10],["Job","job",42],["Psalms","psalms",150],["Proverbs","proverbs",31],["Ecclesiastes","ecclesiastes",12],["Song of Solomon","song-of-solomon",8],["Isaiah","isaiah",66],["Jeremiah","jeremiah",52],["Lamentations","lamentations",5],["Ezekiel","ezekiel",48],["Daniel","daniel",12],["Hosea","hosea",14],["Joel","joel",3],["Amos","amos",9],["Obadiah","obadiah",1],["Jonah","jonah",4],["Micah","micah",7],["Nahum","nahum",3],["Habakkuk","habakkuk",3],["Zephaniah","zephaniah",3],["Haggai","haggai",2],["Zechariah","zechariah",14],["Malachi","malachi",4],["Matthew","matthew",28],["Mark","mark",16],["Luke","luke",24],["John","john",21],["Acts","acts",28],["Romans","romans",16],["1 Corinthians","1-corinthians",16],["2 Corinthians","2-corinthians",13],["Galatians","galatians",6],["Ephesians","ephesians",6],["Philippians","philippians",4],["Colossians","colossians",4],["1 Thessalonians","1-thessalonians",5],["2 Thessalonians","2-thessalonians",3],["1 Timothy","1-timothy",6],["2 Timothy","2-timothy",4],["Titus","titus",3],["Philemon","philemon",1],["Hebrews","hebrews",13],["James","james",5],["1 Peter","1-peter",5],["2 Peter","2-peter",3],["1 John","1-john",5],["2 John","2-john",1],["3 John","3-john",1],["Jude","jude",1],["Revelation","revelation",22]];

const DAILY_SCRIPTURES = [
  {ref:"Psalm 23:1",book:"Psalms",chapter:23,thought:"Jehovah cares for and guides those who trust in him."},
  {ref:"Proverbs 3:5, 6",book:"Proverbs",chapter:3,thought:"Trust Jehovah and look to him for direction in every part of life."},
  {ref:"Isaiah 41:10",book:"Isaiah",chapter:41,thought:"Jehovah offers strength and support when we feel afraid."},
  {ref:"Matthew 6:33",book:"Matthew",chapter:6,thought:"Keep spiritual things first while trusting Jehovah to care for your needs."},
  {ref:"Philippians 4:6, 7",book:"Philippians",chapter:4,thought:"Prayer can help us find peace when we are anxious."},
  {ref:"Romans 12:12",book:"Romans",chapter:12,thought:"Stay hopeful, endure difficulties, and keep praying."},
  {ref:"Psalm 37:5",book:"Psalms",chapter:37,thought:"Commit your way to Jehovah and rely on him."}
];
const STARTER_PLAN = [
  {day:1,book:"Genesis",chapter:1,focus:"Jehovah is the Creator"},
  {day:2,book:"Psalm",chapter:19,focus:"Appreciating Jehovah's works"},
  {day:3,book:"Proverbs",chapter:3,focus:"Trusting Jehovah"},
  {day:4,book:"Matthew",chapter:5,focus:"Jesus' Sermon on the Mount"},
  {day:5,book:"Matthew",chapter:6,focus:"Putting spiritual things first"},
  {day:6,book:"Luke",chapter:15,focus:"Jehovah's mercy"},
  {day:7,book:"John",chapter:17,focus:"Getting to know Jehovah"}
];
const STARTER_MEMORY_CARDS = [
  {id:"starter-1",reference:"Psalm 23:1",question:"Who is described as our Shepherd?",answer:"Jehovah is our Shepherd, so we can trust his care and guidance."},
  {id:"starter-2",reference:"Proverbs 3:5, 6",question:"What should we do when we need direction?",answer:"Trust in Jehovah with all our heart and take him into account in all our ways."},
  {id:"starter-3",reference:"Matthew 6:33",question:"What should we keep seeking first?",answer:"The Kingdom and Jehovah's righteousness."},
  {id:"starter-4",reference:"Philippians 4:6, 7",question:"What can help us when we feel anxious?",answer:"Pray to Jehovah about our concerns and trust in the peace he gives."}

];
const QUIZ_QUESTIONS = [
{level:"Beginner",q:"Who created the heavens and the earth?",a:["Moses","Jehovah","Abraham","David"],correct:1,why:"Genesis 1:1 identifies God as the Creator of the heavens and the earth."},
{level:"Beginner",q:"Who built an ark before the Flood?",a:["Noah","Solomon","Peter","Joseph"],correct:0,why:"Noah obeyed Jehovah and built the ark (Genesis chapters 6-7)."},
{level:"Beginner",q:"Where was Jesus born?",a:["Nazareth","Jerusalem","Bethlehem","Capernaum"],correct:2,why:"Jesus was born in Bethlehem, fulfilling Micah 5:2."},
{level:"Beginner",q:"Who was swallowed by a big fish?",a:["Jonah","Daniel","Job","Elijah"],correct:0,why:"Jonah 1:17 says Jehovah provided a great fish to swallow Jonah."},
{level:"Beginner",q:"What is the first book of the Bible?",a:["Exodus","Psalms","Matthew","Genesis"],correct:3,why:"Genesis is the first book of the Bible."},
{level:"Intermediate",q:"Which quality is listed as a fruitage of the spirit?",a:["Pride","Self-control","Jealousy","Greed"],correct:1,why:"Galatians 5:22, 23 lists self-control among the fruitage of the spirit."},
{level:"Intermediate",q:"Who interpreted Pharaoh's dreams in Egypt?",a:["Moses","Joseph","Aaron","Daniel"],correct:1,why:"Joseph interpreted Pharaoh's dreams (Genesis 41)."},
{level:"Intermediate",q:"What did Jesus say is the greatest commandment?",a:["Love Jehovah with your whole heart","Never make a mistake","Become wealthy","Avoid all questions"],correct:0,why:"Jesus said to love Jehovah with one's whole heart, soul, and mind (Matthew 22:37, 38)."},
{level:"Intermediate",q:"Which disciple denied knowing Jesus three times?",a:["John","Thomas","Peter","Andrew"],correct:2,why:"Peter denied knowing Jesus three times before the rooster crowed."},
{level:"Intermediate",q:"Who was known for extraordinary wisdom?",a:["Samson","Solomon","Saul","Gideon"],correct:1,why:"Jehovah granted Solomon exceptional wisdom (1 Kings 3:12)."},
{level:"Advanced",q:"Which prophet saw a vision of dry bones coming to life?",a:["Ezekiel","Amos","Hosea","Micah"],correct:0,why:"Ezekiel chapter 37 records the vision of the valley of dry bones."},
{level:"Advanced",q:"Which congregation received counsel about being lukewarm?",a:["Smyrna","Ephesus","Laodicea","Pergamum"],correct:2,why:"Revelation 3:14-16 contains Jesus' message to Laodicea."},
{level:"Advanced",q:"Who was the high priest when Samuel was serving as a boy?",a:["Eli","Abiathar","Zadok","Caiaphas"],correct:0,why:"Samuel ministered to Jehovah under Eli (1 Samuel 2:11)."},
{level:"Advanced",q:"Which Bible book describes rebuilding Jerusalem's walls under Nehemiah?",a:["Ezra","Nehemiah","Esther","Haggai"],correct:1,why:"Nehemiah led the rebuilding of Jerusalem's walls."},
{level:"Advanced",q:"At which river was Jesus baptized?",a:["Euphrates","Nile","Jordan","Tigris"],correct:2,why:"Jesus was baptized in the Jordan River (Matthew 3:13-17)."}
];


const SCRIPTURE_CROSS_REFERENCES = [
{name:"Jehovah's care",intro:"Passages about Jehovah as a caring guide, provider, and source of comfort.",refs:[["Psalm 23:1-6","Psalms",23],["Isaiah 40:11","Isaiah",40],["Matthew 6:25-34","Matthew",6],["1 Peter 5:7","1 Peter",5],["Psalm 55:22","Psalms",55]]},
{name:"Faith and endurance",intro:"Related counsel about trusting Jehovah through challenges.",refs:[["Hebrews 11:1-6","Hebrews",11],["James 1:2-4","James",1],["Romans 5:3-5","Romans",5],["1 Peter 1:6, 7","1 Peter",1],["Habakkuk 3:17-19","Habakkuk",3]]},
{name:"Prayer",intro:"Examples and counsel about approaching Jehovah in prayer.",refs:[["Matthew 6:9-13","Matthew",6],["Philippians 4:6, 7","Philippians",4],["1 Thessalonians 5:17, 18","1 Thessalonians",5],["Psalm 65:2","Psalms",65],["1 John 5:14","1 John",5]]},
{name:"Love and forgiveness",intro:"Love, patience, kindness, mercy, and forgiveness.",refs:[["1 Corinthians 13:4-7","1 Corinthians",13],["Ephesians 4:32","Ephesians",4],["Colossians 3:12-14","Colossians",3],["Matthew 18:21-35","Matthew",18],["1 Peter 4:8","1 Peter",4]]},
{name:"Kingdom hope",intro:"Bible promises about God's Kingdom and the future it will bring.",refs:[["Daniel 2:44","Daniel",2],["Matthew 6:9, 10","Matthew",6],["Revelation 21:3, 4","Revelation",21],["Psalm 37:10, 11","Psalms",37],["Isaiah 65:21-25","Isaiah",65]]},
{name:"Wisdom",intro:"Where wisdom comes from and how to use it.",refs:[["Proverbs 2:1-6","Proverbs",2],["James 1:5","James",1],["Proverbs 3:5, 6","Proverbs",3],["Proverbs 15:22","Proverbs",15],["Psalm 119:105","Psalms",119]]},
{name:"Jesus' example",intro:"Accounts highlighting Jesus' teachings, compassion, and conduct.",refs:[["Matthew 11:28-30","Matthew",11],["John 13:12-15","John",13],["Mark 6:34","Mark",6],["1 Peter 2:21","1 Peter",2],["Philippians 2:5-8","Philippians",2]]}
];

const BIBLE_TOPICS = [
  {name:"Anxiety and peace",intro:"Passages that can help when worries feel heavy.",refs:[["Philippians 4:6, 7","Philippians",4],["Psalm 94:19","Psalms",94],["Matthew 6:25-34","Matthew",6],["1 Peter 5:7","1 Peter",5]]},
  {name:"Faith and trust",intro:"Build confidence in Jehovah and his promises.",refs:[["Proverbs 3:5, 6","Proverbs",3],["Hebrews 11:1-6","Hebrews",11],["Psalm 37:3-5","Psalms",37],["Isaiah 26:3, 4","Isaiah",26]]},
  {name:"Love",intro:"Explore love for Jehovah and for other people.",refs:[["Matthew 22:37-39","Matthew",22],["1 Corinthians 13:4-8","1 Corinthians",13],["John 13:34, 35","John",13],["1 John 4:7-12","1 John",4]]},
  {name:"Wisdom and decisions",intro:"Find principles to guide everyday choices.",refs:[["James 1:5","James",1],["Proverbs 2:1-6","Proverbs",2],["Proverbs 15:22","Proverbs",15],["Psalm 119:105","Psalms",119]]},
  {name:"Hope for the future",intro:"Reflect on the Bible's promises for a better future.",refs:[["Revelation 21:3, 4","Revelation",21],["Isaiah 65:21-25","Isaiah",65],["John 5:28, 29","John",5],["Psalm 37:10, 11","Psalms",37]]},
  {name:"Forgiveness and mercy",intro:"Learn about Jehovah's mercy and the value of forgiving.",refs:[["Psalm 103:8-14","Psalms",103],["Ephesians 4:31, 32","Ephesians",4],["Luke 15:11-24","Luke",15],["Colossians 3:13","Colossians",3]]},
  {name:"Courage during difficulties",intro:"Find strength to keep going when life is difficult.",refs:[["Isaiah 41:10","Isaiah",41],["Joshua 1:9","Joshua",1],["Psalm 27:1","Psalms",27],["2 Corinthians 4:8, 9","2 Corinthians",4]]},
  {name:"Family and friendship",intro:"Bible principles for strong, kind relationships.",refs:[["Ephesians 5:33","Ephesians",5],["Ephesians 6:1-4","Ephesians",6],["Proverbs 17:17","Proverbs",17],["Colossians 3:12-14","Colossians",3]]}
];

const BIBLE_CHARACTERS = [
  {name:"Abraham",role:"A man of faith",summary:"Left his homeland when Jehovah directed him and showed trust in God's promises.",lessons:["Faith involves acting on what Jehovah asks.","Patience is important while waiting for promises."],refs:[["Genesis 12","Genesis",12],["Genesis 15","Genesis",15],["Hebrews 11:8-12","Hebrews",11]]},
  {name:"Sarah",role:"A woman of faith",summary:"Trusted Jehovah even when the promise of having a son seemed impossible.",lessons:["Jehovah can do what seems impossible to humans.","Faith can grow even while we wait."],refs:[["Genesis 18","Genesis",18],["Genesis 21","Genesis",21],["Hebrews 11:11","Hebrews",11]]},
  {name:"Joseph",role:"A faithful son and servant",summary:"Stayed loyal to Jehovah through betrayal, injustice, and responsibility in Egypt.",lessons:["Keep your integrity when treated unfairly.","Forgiveness can help heal family relationships."],refs:[["Genesis 37","Genesis",37],["Genesis 39","Genesis",39],["Genesis 45","Genesis",45]]},
  {name:"Moses",role:"A humble leader",summary:"Was used to lead the Israelites out of Egypt and guide them through the wilderness.",lessons:["Jehovah can help us face assignments that feel beyond us.","Humility and patience matter when leading others."],refs:[["Exodus 3","Exodus",3],["Exodus 14","Exodus",14],["Numbers 12:3","Numbers",12]]},
  {name:"Ruth",role:"A loyal friend",summary:"Showed loyal love to Naomi and chose to worship Jehovah.",lessons:["Loyal love is shown through actions.","Jehovah values sincere people from every background."],refs:[["Ruth 1","Ruth",1],["Ruth 2","Ruth",2],["Ruth 4","Ruth",4]]},
  {name:"Hannah",role:"A woman of prayer",summary:"Prayed earnestly to Jehovah and kept her promise after Samuel was born.",lessons:["Speak openly to Jehovah in prayer.","Show gratitude when prayers are answered."],refs:[["1 Samuel 1","1 Samuel",1],["1 Samuel 2","1 Samuel",2]]},
  {name:"David",role:"A courageous king",summary:"Showed courage against Goliath and, despite serious mistakes, repented and sought Jehovah.",lessons:["Rely on Jehovah rather than your own strength.","Accept correction and sincerely repent."],refs:[["1 Samuel 17","1 Samuel",17],["Psalm 51","Psalms",51],["1 Samuel 24","1 Samuel",24]]},
  {name:"Esther",role:"A courageous queen",summary:"Risked her position to speak up and help protect her people.",lessons:["Courage may mean speaking up at the right time.","Use your position to help others."],refs:[["Esther 4","Esther",4],["Esther 5","Esther",5],["Esther 7","Esther",7]]},
  {name:"Daniel",role:"A man of integrity",summary:"Maintained his worship and habits of prayer while living in a foreign land.",lessons:["Decide in advance to stay loyal to Jehovah.","Keep a regular routine of prayer."],refs:[["Daniel 1","Daniel",1],["Daniel 6","Daniel",6]]},
  {name:"Mary",role:"The mother of Jesus",summary:"Accepted a unique assignment with humility and expressed confidence in Jehovah.",lessons:["Be willing to serve Jehovah humbly.","Think deeply about spiritual matters."],refs:[["Luke 1:26-38","Luke",1],["Luke 2:19","Luke",2],["Luke 2:41-52","Luke",2]]},
  {name:"Peter",role:"An apostle of Jesus",summary:"Made mistakes but accepted help, grew in courage, and became a devoted apostle.",lessons:["A mistake does not have to define your future.","Accept counsel and keep growing."],refs:[["Luke 22:54-62","Luke",22],["John 21:15-19","John",21],["Acts 4:18-20","Acts",4]]},
  {name:"Paul",role:"An apostle and missionary",summary:"Changed his course after learning the truth about Jesus and worked hard to encourage congregations.",lessons:["Be willing to change when you learn better.","Persevere and encourage others through difficulties."],refs:[["Acts 9:1-22","Acts",9],["Acts 16:22-34","Acts",16],["2 Timothy 4:7, 8","2 Timothy",4]]}
];

export default function Home() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authMessage, setAuthMessage] = useState("");
  const [recoveryMode, setRecoveryMode] = useState(() => typeof window !== "undefined" && (new URLSearchParams(window.location.search).get("recovery") === "1" || window.location.hash.includes("type=recovery")));
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [entries, setEntries] = useState([]);
  const [passage, setPassage] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [notes, setNotes] = useState("");
  const [loadingEntries, setLoadingEntries] = useState(false);
  const [saving, setSaving] = useState(false);
  const [cloudReady, setCloudReady] = useState(false);
  const [selectedBook, setSelectedBook] = useState("Genesis");
  const [selectedChapter, setSelectedChapter] = useState("1");
  const [readChapters, setReadChapters] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [bookmarkNote, setBookmarkNote] = useState("");
  const [meetingDate, setMeetingDate] = useState(new Date().toISOString().slice(0, 10));
  const [meetingTitle, setMeetingTitle] = useState("");
  const [meetingScripture, setMeetingScripture] = useState("");
  const [meetingNotes, setMeetingNotes] = useState("");
  const [meetingRecords, setMeetingRecords] = useState([]);
  const [dailyReflection, setDailyReflection] = useState("");
  const [journalQuestion, setJournalQuestion] = useState("");
  const [journalApplication, setJournalApplication] = useState("");
  const [memoryCards, setMemoryCards] = useState([]);
  const [activeMemoryCard, setActiveMemoryCard] = useState(0);
  const [showMemoryAnswer, setShowMemoryAnswer] = useState(false);
  const [newCardReference, setNewCardReference] = useState("");
  const [newCardQuestion, setNewCardQuestion] = useState("");
  const [newCardAnswer, setNewCardAnswer] = useState("");
  const [spiritualGoals, setSpiritualGoals] = useState([]);
  const [newGoal, setNewGoal] = useState("");
  const [calendarMonth, setCalendarMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [selectedCalendarDate, setSelectedCalendarDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [quizLevel, setQuizLevel] = useState("Beginner");
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizChoice, setQuizChoice] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizBest, setQuizBest] = useState({});
  const [assistantPassage, setAssistantPassage] = useState("");
  const [assistantFocus, setAssistantFocus] = useState("Understand the passage");
  const [assistantReady, setAssistantReady] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState("Anxiety and peace");
  const [selectedCrossReference, setSelectedCrossReference] = useState("Jehovah's care");
  const [crossReferenceSearch, setCrossReferenceSearch] = useState("");
  const [characterSearch, setCharacterSearch] = useState("");
  const [selectedCharacter, setSelectedCharacter] = useState("Abraham");
  const [selectedReportMonth, setSelectedReportMonth] = useState(() => new Date().toISOString().slice(0, 7));
  const [timerDuration, setTimerDuration] = useState(20 * 60);
  const [timerSeconds, setTimerSeconds] = useState(20 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerComplete, setTimerComplete] = useState(false);
  const [researchNotes, setResearchNotes] = useState([]);
  const [researchSearch, setResearchSearch] = useState("");
  const [researchTitle, setResearchTitle] = useState("");
  const [researchQuestion, setResearchQuestion] = useState("");
  const [researchReferences, setResearchReferences] = useState("");
  const [researchFindings, setResearchFindings] = useState("");
  const [researchConclusion, setResearchConclusion] = useState("");
  const [plannerTasks, setPlannerTasks] = useState([]);
  const [plannerTaskText, setPlannerTaskText] = useState("");
  const [plannerTaskDate, setPlannerTaskDate] = useState(() => new Date().toISOString().slice(0,10));
  const [bestieConnection, setBestieConnection] = useState(null);
  const [bestieUpdates, setBestieUpdates] = useState([]);
  const [bestieInviteCode, setBestieInviteCode] = useState("");
  const [bestieJoinCode, setBestieJoinCode] = useState("");
  const [bestieMessage, setBestieMessage] = useState("");
  const [bestieKind, setBestieKind] = useState("encouragement");
  const [bestieFilter, setBestieFilter] = useState("all");
  const [bestieStatus, setBestieStatus] = useState("");
  const [bestieBusy, setBestieBusy] = useState(false);
  const [bestieChatMessages, setBestieChatMessages] = useState([]);
  const [bestieChatDraft, setBestieChatDraft] = useState("");
  const [bestieChatSending, setBestieChatSending] = useState(false);
  const [bestieChatStatus, setBestieChatStatus] = useState("");
  const [bestiePartnerOnline, setBestiePartnerOnline] = useState(false);
  const [bestieMemoryDraft, setBestieMemoryDraft] = useState("");
  const [bestieMemoryType, setBestieMemoryType] = useState("Favourite moment");
  const [bestieMemorySaving, setBestieMemorySaving] = useState(false);
  const [bestieProfiles, setBestieProfiles] = useState([]);
  const [profileName, setProfileName] = useState("");
  const [profileAvatar, setProfileAvatar] = useState("💜");
  const [profileTheme, setProfileTheme] = useState("lavender");
  const [groupSpaces, setGroupSpaces] = useState([]);
  const [activeGroupId, setActiveGroupId] = useState("");
  const [groupMembers, setGroupMembers] = useState([]);
  const [groupUpdates, setGroupUpdates] = useState([]);
  const [groupNameInput, setGroupNameInput] = useState("");
  const [groupJoinCode, setGroupJoinCode] = useState("");
  const [groupInviteCode, setGroupInviteCode] = useState("");
  const [groupMessage, setGroupMessage] = useState("");
  const [groupKind, setGroupKind] = useState("encouragement");
  const [groupStatus, setGroupStatus] = useState("");
  const [groupBusy, setGroupBusy] = useState(false);
  const [groupChallengeLesson, setGroupChallengeLesson] = useState("");

  const bestieChallengeTitle = "7-Day Bible Reading Challenge";
  const bestieChallengePlan = ["Genesis 1","Psalm 19","Proverbs 3","Matthew 5","Matthew 6","Luke 15","John 17"];
  const groupChallengeTitle = "7-Day Squad Bible Reading Challenge";
  const groupChallengePlan = ["Genesis 1","Psalm 19","Proverbs 3","Matthew 5","Matthew 6","Luke 15","John 17"];
  const groupChallengePrefix = "GROUP CHALLENGE CHECK-IN: " + groupChallengeTitle;
  const groupChallengeActive = groupUpdates.some(item => item.update_type === "shared_goal" && item.content.startsWith("GROUP CHALLENGE: " + groupChallengeTitle));
  const groupChallengeCheckins = groupUpdates.filter(item => item.update_type === "reading_plan" && item.content.startsWith(groupChallengePrefix));
  const groupChallengeDayCounts = groupChallengePlan.map((_, index) => groupChallengeCheckins.filter(item => item.content.includes("| DAY: " + (index + 1) + " |")).length);
  const myGroupChallengeCheckins = session ? groupChallengeCheckins.filter(item => item.author_id === session.user.id) : [];
  const myGroupChallengeDayCounts = groupChallengePlan.map((_, index) => myGroupChallengeCheckins.filter(item => item.content.includes("| DAY: " + (index + 1) + " |")).length);
  const groupChallengeNextDay = myGroupChallengeDayCounts.findIndex(count => count === 0) + 1 || (myGroupChallengeDayCounts.every(count => count > 0) ? 8 : 1);
  const groupChallengeParticipants = new Set(groupChallengeCheckins.map(item => item.author_id)).size;
  const groupAchievementList = [
    {title:"First steps",icon:"🌱",target:1,detail:"First group check-in"},
    {title:"Growing together",icon:"🔥",target:3,detail:"3 shared check-ins"},
    {title:"Faithful circle",icon:"💜",target:7,detail:"7 shared check-ins"},
    {title:"Squad champions",icon:"🏆",target:14,detail:"14 shared check-ins"}
  ];
  const groupLeaderboard = groupMembers.map(member => {
    const memberCheckins = groupChallengeCheckins.filter(item => item.author_id === member.user_id);
    const completedDays = [...new Set(memberCheckins.flatMap(item => {
      const match = item.content.match(/\| DAY: (\d+) \|/);
      return match ? [Number(match[1])] : [];
    }))].filter(day => day >= 1 && day <= 7).length;
    const checkinCount = memberCheckins.length;
    const memberPosts = groupUpdates.filter(item => item.author_id === member.user_id);
    const points = memberPosts.reduce((total,item) => {
      if (item.update_type === "reading_plan" && item.content.startsWith(groupChallengePrefix)) return total + 10;
      if (item.update_type === "reading_plan") return total + 7;
      if (item.update_type === "encouragement") return total + 5;
      if (item.update_type === "shared_goal") return total + 3;
      return total;
    },0);
    const badge = checkinCount >= 7 ? "🏆 Squad star" : checkinCount >= 3 ? "🔥 On a roll" : checkinCount >= 1 ? "🌱 Getting started" : "✨ Ready to begin";
    return { ...member, completedDays, checkinCount, points, badge };
  }).sort((a,b) => b.points-a.points || b.completedDays-a.completedDays || b.checkinCount-a.checkinCount || (a.user_id===session?.user?.id ? -1 : 1));
  const myGroupRewardPoints = groupLeaderboard.find(member => member.user_id === session?.user?.id)?.points || 0;
  const groupRewardCatalog = [
    {title:"Faith Starter",icon:"🌱",points:10,description:"Your first reward badge"},
    {title:"Squad Shout-out",icon:"📣",points:25,description:"Unlock a special group-wall celebration"},
    {title:"Reading Captain",icon:"📖",points:50,description:"Choose the next group reading theme"},
    {title:"Faith Champion",icon:"🏆",points:100,description:"Unlock the ultimate squad title"}
  ];
  const todayBestieKey = (() => { const d=new Date(); return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-"); })();
  const bestieDailyMissions = [
    {id:"read",title:"Read a Bible chapter",icon:"📖",kind:"reading_plan",prompt:"Today I read: ____\\nOne thought I want to remember: ____"},
    {id:"lesson",title:"Share one lesson",icon:"💡",kind:"reading_plan",prompt:"A lesson from today's Bible reading: ____\\nHow I can apply it: ____"},
    {id:"encourage",title:"Encourage your bestie",icon:"💌",kind:"encouragement",prompt:"One thing I appreciate about you today is..."}
  ];
  const todayMissionPrefix = "BESTIE MISSION: " + todayBestieKey + ":";
  const todayMissionUpdates = bestieUpdates.filter(item => item.content.startsWith(todayMissionPrefix));
  const myTodayMissionIds = bestieDailyMissions.filter(mission => todayMissionUpdates.some(item => item.author_id === session?.user?.id && item.content.startsWith(todayMissionPrefix + mission.id + ":"))).map(mission => mission.id);
  const partnerTodayMissionIds = bestieDailyMissions.filter(mission => todayMissionUpdates.some(item => item.author_id !== session?.user?.id && item.content.startsWith(todayMissionPrefix + mission.id + ":"))).map(mission => mission.id);
  const duoDailyMissionComplete = myTodayMissionIds.length === 3 && partnerTodayMissionIds.length === 3;
  const bestieWeekDateKeys = Array.from({length:7},(_,index)=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-(6-index));return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");});
  const bestieMemoryEntries = bestieUpdates.filter(item => item.content.startsWith("MEMORY VAULT:"));
  const bestieWeeklyMissionEntries = bestieUpdates.map(item=>{const match=item.content.match(/^BESTIE MISSION: (\\d{4}-\\d{2}-\\d{2}):([a-z]+):/);return match?{...item,missionDate:match[1],missionId:match[2]}:null;}).filter(item=>item && bestieWeekDateKeys.includes(item.missionDate));
  const bestieBattleBoard = [
    {id:session?.user?.id,name:bestieProfiles.find(item=>item.user_id===session?.user?.id)?.display_name || profileName || "You",avatar:bestieProfiles.find(item=>item.user_id===session?.user?.id)?.avatar || profileAvatar || "💜"},
    {id:bestieConnection?.owner_id===session?.user?.id?bestieConnection?.partner_id:bestieConnection?.owner_id,name:bestieProfiles.find(item=>item.user_id!==session?.user?.id)?.display_name || "Bestie",avatar:bestieProfiles.find(item=>item.user_id!==session?.user?.id)?.avatar || "🌟"}
  ].map(person=>{const posts=bestieWeeklyMissionEntries.filter(item=>item.author_id===person.id);return {...person,points:posts.length*5,missions:posts.length,activeDays:new Set(posts.map(item=>item.missionDate)).size};}).sort((a,b)=>b.points-a.points || b.activeDays-a.activeDays || a.name.localeCompare(b.name));
  const bestieBattleLeader=bestieBattleBoard[0]?.points>bestieBattleBoard[1]?.points?bestieBattleBoard[0]:null;
  const bestieMysteryRewards = [
    {points:15,name:"Kindness Crown",icon:"👑",message:"Your duo unlocked the Kindness Crown! Each of you shares one thing you appreciate about the other."},
    {points:30,name:"Reading Date Pick",icon:"📚",message:"Your duo unlocked a Reading Date Pick! Choose a Bible chapter to read and discuss together."},
    {points:45,name:"Hype Letter",icon:"💌",message:"Your duo unlocked a Hype Letter! Send your bestie a thoughtful message of encouragement today."},
    {points:60,name:"Faith Duo Badge",icon:"💜",message:"Your duo unlocked the Faith Duo Badge! Celebrate the spiritual progress you are making together."}
  ];
  const bestieMysteryTotalPoints=bestieBattleBoard.reduce((sum,person)=>sum+person.points,0);
  const bestieMysteryBoxesEarned=Math.min(bestieMysteryRewards.length,Math.floor(bestieMysteryTotalPoints/15));
  const bestieMysteryOpened=bestieUpdates.filter(item=>item.content.startsWith("BESTIE MYSTERY BOX OPENED:")).length;
  const bestieMysteryNext=bestieMysteryRewards[bestieMysteryOpened];
  const bestieMysteryCanOpen=bestieMysteryOpened<bestieMysteryBoxesEarned && Boolean(bestieMysteryNext);
  function openBestieMysteryBox() {
    if (!bestieMysteryCanOpen) return;
    const reward=bestieMysteryNext;
    setBestieKind("encouragement");
    setBestieMessage("BESTIE MYSTERY BOX OPENED: "+todayBestieKey+":"+reward.name+"\\n\\n🎁 "+reward.message+"\\n\\nOur reaction: ____");
    setBestieStatus("Surprise unlocked! Add your reaction, then share it with your bestie. 🎁");
    document.querySelector(".bestie-compose")?.scrollIntoView({behavior:"smooth",block:"center"});
  }


  function prepareBestieMission(mission) {
    setBestieKind(mission.kind);
    setBestieMessage(todayMissionPrefix + mission.id + ":\\n" + mission.prompt);
    setBestieStatus("Add your own words, then share the mission with your bestie. 💜");
    document.querySelector(".bestie-compose")?.scrollIntoView({behavior:"smooth",block:"center"});
  }
  const activeBestieChallenge = bestieUpdates.find(item => item.update_type === "shared_goal" && item.content.startsWith("CHALLENGE: " + bestieChallengeTitle));
  const bestieChallengeCheckins = activeBestieChallenge ? bestieUpdates.filter(item => item.update_type === "reading_plan" && item.content.startsWith("CHALLENGE CHECK-IN: " + bestieChallengeTitle)).length : 0;
  const bestieChallengeEntries = bestieUpdates.filter(item => item.update_type === "reading_plan" && item.content.startsWith("CHALLENGE CHECK-IN: " + bestieChallengeTitle));
  const myChallengeDays = session ? bestieChallengeEntries.filter(item => item.author_id === session.user.id).length : 0;
  const partnerChallengeDays = session ? bestieChallengeEntries.filter(item => item.author_id !== session.user.id).length : 0;
  const recentChallengeDays = [...new Set(bestieChallengeEntries.map(item => new Date(item.created_at).toLocaleDateString()))].length;
  const weeklySharedGoals = bestieUpdates.filter(item => item.update_type === "shared_goal" && !item.content.startsWith("CHALLENGE: ")).slice(0,3);
  const bestieActivityWeek = Array.from({length:7},(_,index)=>{
    const day=new Date(); day.setHours(0,0,0,0); day.setDate(day.getDate()-(6-index));
    const dateKey=[day.getFullYear(),String(day.getMonth()+1).padStart(2,"0"),String(day.getDate()).padStart(2,"0")].join("-");
    const activity=bestieUpdates.filter(item=>{
      const created=new Date(item.created_at);
      const key=[created.getFullYear(),String(created.getMonth()+1).padStart(2,"0"),String(created.getDate()).padStart(2,"0")].join("-");
      return key===dateKey;
    });
    return {dateKey,label:day.toLocaleDateString(undefined,{weekday:"short"}),day:day.getDate(),mine:activity.some(item=>item.author_id===session?.user?.id),partner:activity.some(item=>item.author_id!==session?.user?.id),count:activity.length};
  });
  const bestieTogetherDays=bestieActivityWeek.filter(day=>day.mine&&day.partner).length;
  const bestieActiveDays=bestieActivityWeek.filter(day=>day.mine||day.partner).length;
  const bestieMilestones=[{days:3,name:"Growing Together",icon:"🌱",reward:"First shared activity milestone"},{days:7,name:"One Week Strong",icon:"🔥",reward:"A full week of showing up"},{days:14,name:"Faithful Friends",icon:"💜",reward:"Two weeks of shared encouragement"},{days:30,name:"Unstoppable Duo",icon:"🏆",reward:"30 days of shared activity"}];
  const bestieRecordedActivityDays=[...new Set(bestieUpdates.map(item=>{const d=new Date(item.created_at);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");}))].length;
  const bestieUnlockedMilestones=bestieMilestones.filter(item=>bestieRecordedActivityDays>=item.days);
  const bestieNextMilestone=bestieMilestones.find(item=>bestieRecordedActivityDays<item.days)||null;
  const bestieMilestoneProgress=bestieNextMilestone?Math.min(100,Math.round(bestieRecordedActivityDays/bestieNextMilestone.days*100)):100;
  const mySharedPostCount = session ? bestieUpdates.filter(item=>item.author_id===session.user.id).length : 0;
  const partnerSharedPostCount = bestieUpdates.length - mySharedPostCount;
  const makeAchievementBadges = (checkins, posts) => [
    {name:"First Check-in",icon:"🌱",detail:"Share your first challenge reflection",earned:checkins>=1},
    {name:"Bible Explorer",icon:"📖",detail:"Log 3 Bible reading check-ins",earned:checkins>=3},
    {name:"Seven-Day Finisher",icon:"🏆",detail:"Complete 7 personal check-ins",earned:checkins>=7},
    {name:"Encourager",icon:"💌",detail:"Share 5 updates with your bestie",earned:posts>=5},
    {name:"Faithful Friend",icon:"💜",detail:"Share 10 updates together",earned:posts>=10}
  ];
  const myAchievementBadges = makeAchievementBadges(myChallengeDays,mySharedPostCount);
  const partnerAchievementBadges = makeAchievementBadges(partnerChallengeDays,partnerSharedPostCount);
  const profileThemes = [
    {id:"lavender",name:"Lavender",colors:["#f0e7ff","#d8c3f5"]},
    {id:"ocean",name:"Ocean",colors:["#dff5ff","#a9d9ed"]},
    {id:"sunrise",name:"Sunrise",colors:["#fff0df","#ffd0a8"]},
    {id:"forest",name:"Forest",colors:["#e3f3e8","#b8ddc4"]}
  ];
  async function shareBestieChallenge() {
    if (!bestieConnection || !session || !supabase) return;
    setBestieBusy(true); setBestieStatus("");
    const content = ["CHALLENGE: " + bestieChallengeTitle,"7 days of reading together, encouraging each other, and sharing one lesson each day.","","Reading plan:",...bestieChallengePlan.map((ref,i)=>"Day " + (i+1) + ": " + ref)].join("\n");
    const { data, error } = await supabase.from("bestie_shared_updates").insert({connection_id:bestieConnection.id,author_id:session.user.id,update_type:"shared_goal",content}).select("id, author_id, update_type, content, created_at").single();
    if (error) setBestieStatus("Could not start the challenge. Please try again.");
    else { setBestieUpdates(prev=>[data,...prev]); setBestieStatus("Your 7-day challenge has started! 💜"); }
    setBestieBusy(false);
  }
  function checkInBestieChallenge() {
    if (!activeBestieChallenge) return;
    if (bestieChallengeCheckins >= 7) { setBestieStatus("You have logged all 7 challenge check-ins. Amazing consistency!"); return; }
    const day = bestieChallengeCheckins + 1;
    setBestieKind("reading_plan");
    setBestieMessage(["CHALLENGE CHECK-IN: " + bestieChallengeTitle,"Day " + day + " of 7 • Reading: " + bestieChallengePlan[day-1],"One lesson I learned: "].join("\n"));
    setBestieStatus("Add your personal lesson, then share your check-in below. 💜");
    document.querySelector(".bestie-compose")?.scrollIntoView({behavior:"smooth",block:"center"});
  }

  useEffect(() => {
    if (!session || !supabase) { setBestieConnection(null); setBestieUpdates([]); return; }
    let active = true;
    (async () => {
      const { data, error } = await supabase.from("bestie_connections")
        .select("id, owner_id, partner_id, invite_code, status, created_at")
        .or("owner_id.eq." + session.user.id + ",partner_id.eq." + session.user.id)
        .order("created_at", { ascending: false }).limit(1).maybeSingle();
      if (!active) return;
      if (error) { setBestieStatus("Run the Bestie Connect database setup to activate this feature."); return; }
      setBestieConnection(data || null);
      if (data?.status === "pending" && data.owner_id === session.user.id) setBestieInviteCode(data.invite_code);
      if (data?.status === "connected") {
        const { data: updates, error: updateError } = await supabase.from("bestie_shared_updates")
          .select("id, author_id, update_type, content, created_at").eq("connection_id", data.id)
          .order("created_at", { ascending: false }).limit(50);
        if (!active) return;
        if (!updateError) setBestieUpdates(updates || []);
      }
    })();
    return () => { active = false; };
  }, [session]);


  useEffect(() => {
    if (!session || !supabase || bestieConnection?.status !== "connected") {
      setBestieChatMessages([]);
      setBestiePartnerOnline(false);
      return;
    }
    let active = true;
    const partnerId = bestieConnection.owner_id === session.user.id ? bestieConnection.partner_id : bestieConnection.owner_id;
    (async () => {
      const { data, error } = await supabase.from("bestie_chat_messages")
        .select("id, connection_id, sender_id, message, created_at")
        .eq("connection_id", bestieConnection.id)
        .order("created_at", { ascending: false }).limit(100);
      if (!active) return;
      if (!error) setBestieChatMessages((data || []).reverse());
      else setBestieChatStatus("Chat setup needs attention. Refresh or check the Bestie chat database setup.");
    })();
    const channel = supabase.channel("bestie-live-" + bestieConnection.id, {
      config: { presence: { key: session.user.id } }
    })
      .on("postgres_changes", {
        event: "INSERT", schema: "public", table: "bestie_chat_messages",
        filter: "connection_id=eq." + bestieConnection.id
      }, payload => {
        if (!active) return;
        setBestieChatMessages(current => current.some(item => item.id === payload.new.id) ? current : [...current, payload.new].slice(-100));
      })
      .on("presence", { event: "sync" }, () => {
        if (!active) return;
        const presence = channel.presenceState();
        const onlineUsers = Object.values(presence).flat().map(item => item.user_id);
        setBestiePartnerOnline(onlineUsers.includes(partnerId));
      })
      .subscribe(async status => {
        if (status === "SUBSCRIBED") await channel.track({ user_id: session.user.id, online_at: new Date().toISOString() });
      });
    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }, [session, bestieConnection?.id, bestieConnection?.status]);

  useEffect(() => {
    if (!session || !supabase || bestieConnection?.status !== "connected") {
      setBestieProfiles([]);
      return;
    }
    let active = true;
    const partnerId = bestieConnection.owner_id === session.user.id ? bestieConnection.partner_id : bestieConnection.owner_id;
    (async () => {
      const { data, error } = await supabase.from("bestie_profiles")
        .select("user_id, display_name, avatar, theme, updated_at")
        .in("user_id", [session.user.id, partnerId]);
      if (!active) return;
      if (!error) {
        const profiles = data || [];
        setBestieProfiles(profiles);
        const mine = profiles.find(item => item.user_id === session.user.id);
        setProfileName(mine?.display_name || session.user.user_metadata?.display_name || "");
        setProfileAvatar(mine?.avatar || "💜");
        setProfileTheme(mine?.theme || "lavender");
      } else setBestieStatus("Profile sync needs the latest Bestie profile database setup.");
    })();
    return () => { active = false; };
  }, [session, bestieConnection?.id, bestieConnection?.status]);

  async function saveBestieProfile(event) {
    event.preventDefault();
    if (!session || !supabase || !profileName.trim()) return;
    setBestieBusy(true);
    const { data, error } = await supabase.from("bestie_profiles").upsert({
      user_id: session.user.id, display_name: profileName.trim(), avatar: profileAvatar, theme: profileTheme,
      updated_at: new Date().toISOString()
    }).select("user_id, display_name, avatar, theme, updated_at").single();
    if (error) setBestieStatus("Could not save your profile. Please try again.");
    else {
      setBestieProfiles(prev => [...prev.filter(item => item.user_id !== session.user.id), data]);
      setBestieStatus("Your profile is saved. 💜");
    }
    setBestieBusy(false);
  }


  useEffect(() => {
    if (!session || !supabase) { setGroupSpaces([]); setGroupMembers([]); setGroupUpdates([]); setActiveGroupId(""); return; }
    let active = true;
    (async () => {
      const { data: memberships, error } = await supabase.from("bible_group_members").select("group_id, role").eq("user_id", session.user.id);
      if (!active) return;
      if (error) { setGroupStatus("Group Connect database setup is not available yet."); return; }
      const ids = (memberships || []).map(item => item.group_id);
      if (!ids.length) { setGroupSpaces([]); setGroupMembers([]); setGroupUpdates([]); setActiveGroupId(""); return; }
      const { data: groups, error: groupError } = await supabase.from("bible_groups").select("id,name,invite_code,owner_id,created_at").in("id", ids).order("created_at", {ascending:false});
      if (!active) return;
      if (groupError) { setGroupStatus("Could not load your groups."); return; }
      setGroupSpaces(groups || []);
      const chosen = (groups || []).some(item => item.id === activeGroupId) ? activeGroupId : groups?.[0]?.id || "";
      setActiveGroupId(chosen);
    })();
    return () => { active = false; };
  }, [session, activeGroupId]);

  useEffect(() => {
    if (!session || !supabase || !activeGroupId) { setGroupMembers([]); setGroupUpdates([]); return; }
    let active = true;
    (async () => {
      const [membersResult, updatesResult] = await Promise.all([
        supabase.from("bible_group_members").select("group_id,user_id,role,joined_at").eq("group_id", activeGroupId),
        supabase.from("bible_group_updates").select("id,group_id,author_id,update_type,content,created_at").eq("group_id", activeGroupId).order("created_at",{ascending:false}).limit(60)
      ]);
      if (!active) return;
      if (!membersResult.error) {
        const members = membersResult.data || [];
        const ids = members.map(item => item.user_id);
        const { data: profiles } = ids.length ? await supabase.from("bestie_profiles").select("user_id,display_name,avatar").in("user_id",ids) : {data:[]};
        if (!active) return;
        setGroupMembers(members.map(member => ({...member, profile:(profiles || []).find(profile => profile.user_id === member.user_id)})));
      }
      if (!updatesResult.error) setGroupUpdates(updatesResult.data || []);
      else setGroupStatus("Could not load group updates.");
    })();
    return () => { active = false; };
  }, [session, activeGroupId]);

  async function createBibleGroup(event) {
    event.preventDefault();
    if (!session || !supabase || !groupNameInput.trim()) return;
    setGroupBusy(true); setGroupStatus("");
    const { data, error } = await supabase.rpc("create_bible_group", {group_name_input:groupNameInput.trim()});
    if (error) setGroupStatus(error.message || "Could not create your group.");
    else {
      setGroupNameInput("");
      setGroupInviteCode(data.invite_code);
      setGroupSpaces(prev => [data,...prev.filter(item=>item.id!==data.id)]);
      setActiveGroupId(data.id);
      setGroupStatus("Your group is ready! Share the invite code with your study friends. 💜");
    }
    setGroupBusy(false);
  }

  async function joinBibleGroup(event) {
    event.preventDefault();
    if (!session || !supabase || !groupJoinCode.trim()) return;
    setGroupBusy(true); setGroupStatus("");
    const { data, error } = await supabase.rpc("join_bible_group", {invite_code_input:groupJoinCode.trim().toUpperCase()});
    if (error) setGroupStatus(error.message || "That invite code could not be used.");
    else {
      setGroupJoinCode("");
      const { data: groups } = await supabase.from("bible_groups").select("id,name,invite_code,owner_id,created_at").eq("id",data).maybeSingle();
      if (groups) setGroupSpaces(prev=>[groups,...prev.filter(item=>item.id!==groups.id)]);
      setActiveGroupId(data);
      setGroupStatus("You joined the Bible study group! 🎉");
    }
    setGroupBusy(false);
  }

  async function startGroupChallenge() {
    if (!session || !supabase || !activeGroupId || groupBusy || groupChallengeActive) return;
    setGroupBusy(true);
    const { data, error } = await supabase.from("bible_group_updates").insert({
      group_id:activeGroupId, author_id:session.user.id, update_type:"shared_goal",
      content:"GROUP CHALLENGE: " + groupChallengeTitle + "\\nA seven-day journey through selected Bible chapters. Everyone can check in and share one lesson."
    }).select("id,group_id,author_id,update_type,content,created_at").single();
    if (error) setGroupStatus("Could not start the group challenge. Please try again.");
    else { setGroupUpdates(prev=>[data,...prev]); setGroupStatus("Your group challenge has started! Invite everyone to join. 🔥"); }
    setGroupBusy(false);
  }

  async function checkInGroupChallenge() {
    if (!session || !supabase || !activeGroupId || groupBusy || groupChallengeNextDay > 7 || !groupChallengeLesson.trim()) return;
    const day = groupChallengeNextDay;
    const reading = groupChallengePlan[day - 1];
    setGroupBusy(true);
    const content = groupChallengePrefix + " | DAY: " + day + " | READING: " + reading + "\\nLESSON: " + groupChallengeLesson.trim();
    const { data, error } = await supabase.from("bible_group_updates").insert({
      group_id:activeGroupId, author_id:session.user.id, update_type:"reading_plan", content
    }).select("id,group_id,author_id,update_type,content,created_at").single();
    if (error) setGroupStatus("Your check-in could not be saved. Please try again.");
    else { setGroupUpdates(prev=>[data,...prev]); setGroupChallengeLesson(""); setGroupStatus("Check-in shared with your group! 💜"); }
    setGroupBusy(false);
  }

  async function postBibleGroupUpdate(event) {
    event.preventDefault();
    if (!session || !supabase || !activeGroupId || !groupMessage.trim()) return;
    setGroupBusy(true);
    const { data, error } = await supabase.from("bible_group_updates").insert({
      group_id:activeGroupId, author_id:session.user.id, update_type:groupKind, content:groupMessage.trim()
    }).select("id,group_id,author_id,update_type,content,created_at").single();
    if (error) setGroupStatus("Could not share that group update. Please try again.");
    else { setGroupUpdates(prev=>[data,...prev]); setGroupMessage(""); setGroupStatus("Shared with the group! ✨"); }
    setGroupBusy(false);
  }

  useEffect(() => {
    if (!timerRunning) return;
    const interval = setInterval(() => setTimerSeconds(value => Math.max(0, value - 1)), 1000);
    return () => clearInterval(interval);
  }, [timerRunning]);

  useEffect(() => {
    if (timerSeconds === 0 && timerRunning) {
      setTimerRunning(false);
      setTimerComplete(true);
    }
  }, [timerSeconds, timerRunning]);







  useEffect(() => {
    const savedPlanner = appStorageGet("bible-weekly-planner");
    if (savedPlanner) { try { setPlannerTasks(JSON.parse(savedPlanner)); } catch { appStorageRemove("bible-weekly-planner"); } }
    const savedResearch = appStorageGet("bible-research-notes");
    if (savedResearch) { try { setResearchNotes(JSON.parse(savedResearch)); } catch { appStorageRemove("bible-research-notes"); } }
    const savedBookmarks = appStorageGet("bible-bookmarks");
    const savedMeetings = appStorageGet("bible-meeting-prep");
    const savedCards = appStorageGet("bible-memory-cards");
    if (savedCards) { try { setMemoryCards(JSON.parse(savedCards)); } catch { appStorageRemove("bible-memory-cards"); } }
    else setMemoryCards(STARTER_MEMORY_CARDS);
    const savedGoals = appStorageGet("bible-spiritual-goals");
    if (savedGoals) { try { setSpiritualGoals(JSON.parse(savedGoals)); } catch { appStorageRemove("bible-spiritual-goals"); } }

    if (savedBookmarks) { try { setBookmarks(JSON.parse(savedBookmarks)); } catch { appStorageRemove("bible-bookmarks"); } }
    if (savedMeetings) { try { setMeetingRecords(JSON.parse(savedMeetings)); } catch { appStorageRemove("bible-meeting-prep"); } }
    const savedRead = appStorageGet("bible-read-chapters");
    if (savedRead) { try { setReadChapters(JSON.parse(savedRead)); } catch { appStorageRemove("bible-read-chapters"); } }
    const saved = appStorageGet("bible-study-entries");
    if (saved) {
      try { setEntries(JSON.parse(saved)); } catch { appStorageRemove("bible-study-entries"); }
    }
    if (!supabase) return;
    const activateSession = (nextSession, isRecovery = false) => {
      const nextUserId = nextSession?.user?.id || "guest";
      const currentUserId = window.localStorage.getItem("bible-active-user-id") || "guest";
      if (currentUserId !== nextUserId && !isRecovery) {
        window.localStorage.setItem("bible-active-user-id", nextUserId);
        // Reload after changing accounts so no previous account's in-memory data
        // can flash on screen or be written into the next account's storage.
        window.location.reload();
        return;
      }
      if (isRecovery && nextSession?.user?.id) window.localStorage.setItem("bible-active-user-id", nextUserId);
      setSession(nextSession);
    };
    const isRecoveryRedirect = new URLSearchParams(window.location.search).get("recovery") === "1" || window.location.hash.includes("type=recovery");
    supabase.auth.getSession().then(({ data }) => activateSession(data.session, isRecoveryRedirect));
    const { data: listener } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (event === "PASSWORD_RECOVERY") setRecoveryMode(true);
      activateSession(nextSession, event === "PASSWORD_RECOVERY");
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session || !supabase) {
      setCloudReady(false);
      setLoadingEntries(false);
      return;
    }
    let active = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    async function loadCloudEntries() {
      setLoadingEntries(true);
      setCloudReady(false);
      setAuthMessage("");
      try {
        const { data, error } = await supabase.from("study_entries")
          .select("id, passage, study_date, notes, created_at")
          .order("study_date", { ascending: false })
          .abortSignal(controller.signal);
        if (!active) return;
        if (error) throw error;

        const cloudEntries = (data || []).map(row => ({
          id: row.id, passage: row.passage, date: row.study_date, notes: row.notes || ""
        }));
        const local = JSON.parse(appStorageGet("bible-study-entries") || "[]");
        const cloudIds = new Set(cloudEntries.map(entry => entry.id));
        const pendingLocal = local.filter(entry => !cloudIds.has(entry.id)).map(entry => ({
          ...entry, id: crypto.randomUUID()
        }));
        if (pendingLocal.length) {
          const { error: uploadError } = await supabase.from("study_entries").insert(
            pendingLocal.map(entry => ({
              id: entry.id, user_id: session.user.id, passage: entry.passage,
              study_date: entry.date, notes: entry.notes || ""
            }))
          ).abortSignal(controller.signal);
          if (uploadError) throw uploadError;
          cloudEntries.push(...pendingLocal);
        }
        let extraDataMessage = "";
        const { data: journeyData, error: journeyError } = await supabase
          .from("user_study_data")
          .select("bookmarks, read_chapters, meeting_records, scripture_memory_cards, spiritual_goals, planner_tasks, research_notes")
          .eq("user_id", session.user.id)
          .maybeSingle();
        if (journeyError) {
          extraDataMessage = " Study tools are still saved on this device. Run the latest database setup in Supabase to enable cloud backup.";
        } else if (journeyData) {
          setBookmarks(Array.isArray(journeyData.bookmarks) ? journeyData.bookmarks : []);
          setReadChapters(Array.isArray(journeyData.read_chapters) ? journeyData.read_chapters : []);
          setMeetingRecords(Array.isArray(journeyData.meeting_records) ? journeyData.meeting_records : []);
          const localCards = JSON.parse(appStorageGet("bible-memory-cards") || "[]");
          const localGoals = JSON.parse(appStorageGet("bible-spiritual-goals") || "[]");
          const cloudCards = Array.isArray(journeyData.scripture_memory_cards) ? journeyData.scripture_memory_cards : [];
          const cloudGoals = Array.isArray(journeyData.spiritual_goals) ? journeyData.spiritual_goals : [];
          const localPlanner = JSON.parse(appStorageGet("bible-weekly-planner") || "[]");
          const localResearch = JSON.parse(appStorageGet("bible-research-notes") || "[]");
          const cloudPlanner = Array.isArray(journeyData.planner_tasks) ? journeyData.planner_tasks : [];
          const cloudResearch = Array.isArray(journeyData.research_notes) ? journeyData.research_notes : [];
          const mergeById = (cloudItems, localItems) => {
            const ids = new Set(cloudItems.map(item => item.id));
            return [...cloudItems, ...localItems.filter(item => !ids.has(item.id))];
          };
          const nextPlanner = mergeById(cloudPlanner, localPlanner);
          const nextResearch = mergeById(cloudResearch, localResearch);
          const nextCards = cloudCards.length ? cloudCards : (localCards.length ? localCards : STARTER_MEMORY_CARDS);
          const nextGoals = cloudGoals.length ? cloudGoals : localGoals;
          setMemoryCards(nextCards);
          setSpiritualGoals(nextGoals);
          setPlannerTasks(nextPlanner);
          setResearchNotes(nextResearch);
          appStorageSet("bible-weekly-planner", JSON.stringify(nextPlanner));
          appStorageSet("bible-research-notes", JSON.stringify(nextResearch));
          appStorageSet("bible-bookmarks", JSON.stringify(journeyData.bookmarks || []));
          appStorageSet("bible-read-chapters", JSON.stringify(journeyData.read_chapters || []));
          appStorageSet("bible-meeting-prep", JSON.stringify(journeyData.meeting_records || []));
          appStorageSet("bible-memory-cards", JSON.stringify(nextCards));
          appStorageSet("bible-spiritual-goals", JSON.stringify(nextGoals));
        }

        if (active) {
          cloudEntries.sort((a, b) => b.date.localeCompare(a.date));
          setEntries(cloudEntries);
          appStorageSet("bible-study-entries", JSON.stringify(cloudEntries));
          setCloudReady(true);
          setAuthMessage("Your study history is synced with the cloud." + extraDataMessage);
        }
      } catch (error) {
        if (active) {
          const timedOut = error?.name === "AbortError";
          setAuthMessage(timedOut
            ? "Cloud sync is taking too long. Check your internet connection and try refreshing."
            : "Cloud sync could not finish: " + (error?.message || "Please refresh and try again."));
        }
      } finally {
        clearTimeout(timeout);
        if (active) setLoadingEntries(false);
      }
    }
    loadCloudEntries();
    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [session]);

  useEffect(() => { try { setQuizBest(JSON.parse(appStorageGet("bible-quiz-best") || "{}")); } catch { setQuizBest({}); } }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (memoryCards.length) appStorageSet("bible-memory-cards", JSON.stringify(memoryCards));
    appStorageSet("bible-spiritual-goals", JSON.stringify(spiritualGoals));
  }, [memoryCards, spiritualGoals]);

  useEffect(() => {
    if (!session || !supabase || !cloudReady) return;
    appStorageSet("bible-bookmarks", JSON.stringify(bookmarks));
    appStorageSet("bible-read-chapters", JSON.stringify(readChapters));
    appStorageSet("bible-meeting-prep", JSON.stringify(meetingRecords));
    appStorageSet("bible-weekly-planner", JSON.stringify(plannerTasks));
    appStorageSet("bible-research-notes", JSON.stringify(researchNotes));
    const saveJourneyData = async () => {
      const { error } = await supabase.from("user_study_data").upsert({
        user_id: session.user.id,
        bookmarks,
        read_chapters: readChapters,
        meeting_records: meetingRecords,
        scripture_memory_cards: memoryCards,
        spiritual_goals: spiritualGoals,
        planner_tasks: plannerTasks,
        research_notes: researchNotes,
        updated_at: new Date().toISOString()
      }, { onConflict: "user_id" });
      if (error) setAuthMessage("Your study history is synced, but Bible tools cloud backup failed: " + error.message);
    };
    saveJourneyData();
  }, [session, cloudReady, bookmarks, readChapters, meetingRecords, memoryCards, spiritualGoals, plannerTasks, researchNotes]);

  async function saveDailyReflection(event) {
    event.preventDefault();
    if (!dailyReflection.trim()) return;
    const today = new Date().toISOString().slice(0, 10);
    const scripture = DAILY_SCRIPTURES[Math.floor(new Date(today + "T00:00:00").getTime() / 86400000) % DAILY_SCRIPTURES.length];
    const entry = { id: crypto.randomUUID(), passage: scripture.ref, date: today, notes: "Daily Scripture reflection: " + dailyReflection.trim() };
    const next = [entry, ...entries];
    saveLocal(next);
    setDailyReflection("");
    if (session && supabase) {
      setSaving(true);
      const { error } = await supabase.from("study_entries").insert({
        id: entry.id, user_id: session.user.id, passage: entry.passage,
        study_date: entry.date, notes: entry.notes
      });
      setAuthMessage(error ? "Reflection saved on this device, but cloud sync failed: " + error.message : "Daily reflection saved and synced.");
      setSaving(false);
    } else {
      setAuthMessage("Daily reflection saved on this device. Sign in to sync it across devices.");
    }
  }

  function saveLocal(next) {
    setEntries(next);
    appStorageSet("bible-study-entries", JSON.stringify(next));
  }

  async function signIn(event) {
    event.preventDefault();
    if (!supabase) return setAuthMessage("Sign-in is not configured. Check the Supabase environment variables in Vercel.");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setAuthMessage(error ? error.message : "Signed in successfully.");
  }

  async function requestPasswordReset(event) {
    event.preventDefault();
    if (!supabase) return setAuthMessage("Password recovery is not configured. Please try again later.");
    if (!email.trim()) return setAuthMessage("Enter your account email address first.");
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: "https://my-bible-journey-nine.vercel.app/?recovery=1"
    });
    setAuthMessage(error ? "We could not send the reset email: " + error.message : "If an account uses that email, a password reset link is on its way. Check your inbox and spam folder.");
  }

  async function saveNewPassword(event) {
    event.preventDefault();
    if (!supabase) return setAuthMessage("Password recovery is not configured.");
    if (newPassword.length < 8) return setAuthMessage("Choose a password with at least 8 characters.");
    if (newPassword !== confirmNewPassword) return setAuthMessage("The passwords do not match.");
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) return setAuthMessage("Password update failed: " + error.message);
    setPassword(""); setNewPassword(""); setConfirmNewPassword(""); setRecoveryMode(false);
    if (typeof window !== "undefined") {
      const cleanUrl = new URL(window.location.href);
      cleanUrl.searchParams.delete("recovery");
      cleanUrl.hash = "";
      window.history.replaceState({}, "", cleanUrl.toString());
    }
    setAuthMessage("Your password has been updated. You can now use it the next time you sign in.");
  }

  async function signUp() {
    if (!supabase) return setAuthMessage("Sign-in is not configured. Check the Supabase environment variables in Vercel.");
    if (!email.trim()) return setAuthMessage("Enter your email address first.");
    if (password.length < 8) return setAuthMessage("Choose a password with at least 8 characters.");
    const { error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: { emailRedirectTo: "https://my-bible-journey-nine.vercel.app/" }
    });
    setAuthMessage(error ? "Account creation failed: " + error.message : "Account created. Check your inbox for the verification email before signing in.");
  }

  async function resendSignupConfirmation() {
    if (!supabase) return setAuthMessage("Email verification is not configured.");
    if (!email.trim()) return setAuthMessage("Enter the email address you used to create your account first.");
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: email.trim(),
      options: { emailRedirectTo: "https://my-bible-journey-nine.vercel.app/" }
    });
    setAuthMessage(error ? "We could not resend the verification email: " + error.message : "If that account still needs verification, a new confirmation email has been sent. Check your inbox and spam folder.");
  }

  async function createBestieInvite() {
    if (!session || !supabase) { setBestieStatus("Sign in first. Your bestie needs a separate account too."); return; }
    setBestieBusy(true); setBestieStatus("");
    const { data, error } = await supabase.rpc("create_bestie_invite");
    if (error) setBestieStatus("Invite creation failed. Run the Bestie Connect database setup first.");
    else {
      setBestieInviteCode(data);
      const { data: connection } = await supabase.from("bestie_connections").select("*").eq("owner_id", session.user.id).eq("invite_code", data).maybeSingle();
      setBestieConnection(connection || null);
      setBestieStatus("Invite created! Share this code privately with your bestie.");
    }
    setBestieBusy(false);
  }

  async function joinBestieSpace(event) {
    event.preventDefault();
    if (!session || !supabase || !bestieJoinCode.trim()) return;
    setBestieBusy(true); setBestieStatus("");
    const { data, error } = await supabase.rpc("join_bestie_invite", { invite_code_input: bestieJoinCode.trim().toUpperCase() });
    if (error) setBestieStatus(error.message || "That invite code could not be used. Check it and try again.");
    else {
      const { data: connection } = await supabase.from("bestie_connections").select("*").eq("id", data).maybeSingle();
      setBestieConnection(connection || null); setBestieInviteCode("");
      if (connection) {
        const { data: updates } = await supabase.from("bestie_shared_updates").select("id, author_id, update_type, content, created_at").eq("connection_id", connection.id).order("created_at", { ascending: false }).limit(50);
        setBestieUpdates(updates || []);
      }
      setBestieStatus("You're connected! Your shared space is ready.");
    }
    setBestieBusy(false);
  }

  async function postBestieUpdate(event) {
    event.preventDefault();
    if (!bestieConnection || !bestieMessage.trim() || !session || !supabase) return;
    setBestieBusy(true);
    const { data, error } = await supabase.from("bestie_shared_updates").insert({
      connection_id: bestieConnection.id, author_id: session.user.id, update_type: bestieKind, content: bestieMessage.trim()
    }).select("id, author_id, update_type, content, created_at").single();
    if (error) setBestieStatus("Could not share that update. Please try again.");
    else { setBestieUpdates(prev => [data, ...prev]); setBestieMessage(""); setBestieStatus("Shared with your bestie!"); }
    setBestieBusy(false);
  }


  async function sendBestieChat(event) {
    event.preventDefault();
    const message = bestieChatDraft.trim();
    if (!message || !session || !bestieConnection || !supabase || bestieChatSending) return;
    setBestieChatSending(true);
    setBestieChatStatus("");
    const { data, error } = await supabase.from("bestie_chat_messages").insert({
      connection_id: bestieConnection.id, sender_id: session.user.id, message
    }).select("id, connection_id, sender_id, message, created_at").single();
    if (error) setBestieChatStatus("Message didn't send. Please try again.");
    else {
      setBestieChatMessages(current => current.some(item => item.id === data.id) ? current : [...current, data].slice(-100));
      setBestieChatDraft("");
    }
    setBestieChatSending(false);
  }

  async function saveBestieMemory(event) {
    event.preventDefault();
    const memory = bestieMemoryDraft.trim();
    if (!memory || !session || !bestieConnection || !supabase || bestieMemorySaving) return;
    setBestieMemorySaving(true);
    const dateKey = new Date().toLocaleDateString();
    const content = "MEMORY VAULT: " + dateKey + " | " + bestieMemoryType + " | " + memory;
    const { data, error } = await supabase.from("bestie_shared_updates").insert({
      connection_id: bestieConnection.id, author_id: session.user.id, update_type: "shared_goal", content
    }).select("id, author_id, update_type, content, created_at").single();
    if (error) setBestieStatus("Couldn't save that memory. Please try again.");
    else {
      setBestieUpdates(current => [data, ...current].slice(0,50));
      setBestieMemoryDraft("");
      setBestieStatus("Memory saved to your shared vault. 💜");
    }
    setBestieMemorySaving(false);
  }

  async function signOut() {
    if (supabase) await supabase.auth.signOut();
    else {
      window.localStorage.setItem("bible-active-user-id", "guest");
      window.location.reload();
    }
  }

  async function addEntry(event) {
    event.preventDefault();
    if (!passage.trim()) return;
    const combinedNotes = [notes.trim(), journalQuestion.trim() ? "Question to research: " + journalQuestion.trim() : "", journalApplication.trim() ? "Personal application: " + journalApplication.trim() : ""].filter(Boolean).join("\\n\\n");
    const entry = { id: crypto.randomUUID(), passage: passage.trim(), date, notes: combinedNotes };
    const next = [entry, ...entries];
    saveLocal(next);
    setPassage("");
    setNotes("");
    setJournalQuestion("");
    setJournalApplication("");
    if (session && supabase) {
      setSaving(true);
      const { error } = await supabase.from("study_entries").insert({
        id: entry.id, user_id: session.user.id, passage: entry.passage,
        study_date: entry.date, notes: entry.notes
      });
      if (error) setAuthMessage("Saved on this device, but cloud sync failed: " + error.message);
      else setAuthMessage("Study session saved and synced.");
      setSaving(false);
    }
  }

  async function deleteEntry(id) {
    const next = entries.filter(entry => entry.id !== id);
    saveLocal(next);
    if (session && supabase) {
      const { error } = await supabase.from("study_entries").delete().eq("id", id);
      if (error) setAuthMessage("Removed on this device, but cloud deletion failed: " + error.message);
    }
  }

  const totalBibleChapters = BIBLE_BOOKS.reduce((total, book) => total + book[2], 0);
  const readingPercent = Math.round((readChapters.length / totalBibleChapters) * 100);
  const completedGoals = spiritualGoals.filter(goal => goal.done).length;
  const studyDates = [...new Set(entries.map(entry => entry.date).filter(Boolean))].sort().reverse();
  const todayKey = new Date().toISOString().slice(0, 10);
  const yesterdayKey = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  let studyStreak = 0;
  if (studyDates.length && (studyDates[0] === todayKey || studyDates[0] === yesterdayKey)) {
    let expected = new Date(studyDates[0] + "T00:00:00Z");
    for (const day of studyDates) {
      if (day !== expected.toISOString().slice(0, 10)) break;
      studyStreak += 1;
      expected.setUTCDate(expected.getUTCDate() - 1);
    }
  }

  const studyCount = entries.length;
  const totalStudyWords = entries.reduce((sum, entry) => sum + ((entry.notes || "").trim().split(/\\s+/).filter(Boolean).length), 0);
  const averageStudyWords = studyCount ? Math.round(totalStudyWords / studyCount) : 0;
  const bookStudyCounts = BIBLE_BOOKS.map(([name]) => ({name, count: entries.filter(entry => new RegExp("\\b" + name.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\$&") + "\\b", "i").test(entry.passage || "")).length})).filter(item => item.count > 0).sort((a,b) => b.count-a.count);
  const favouriteStudyBook = bookStudyCounts[0]?.name || "";
  const latestStudy = entries[0];
  const reflectionCount = entries.filter(entry => (entry.notes || "").trim().length > 0).length + meetingRecords.filter(item => (item.notes || "").trim().length > 0).length;
  const studyInsight = studyCount === 0
    ? "Your first study session will start building your personal insights here."
    : studyStreak >= 3
      ? "You've been building a steady study rhythm. Keep protecting that time."
      : favouriteStudyBook
        ? "You've returned to " + favouriteStudyBook + " most often in your saved passage titles. Explore another Bible book next."
        : "You're building your study record. Add a few passage references to uncover more patterns.";
  const activityDates = new Set([...entries.map(item => item.date), ...meetingRecords.map(item => item.date)].filter(Boolean));
  const calendarYear = calendarMonth.getFullYear();
  const calendarMonthIndex = calendarMonth.getMonth();
  const calendarDays = new Date(calendarYear, calendarMonthIndex + 1, 0).getDate();
  const calendarOffset = new Date(calendarYear, calendarMonthIndex, 1).getDay();
  const calendarCells = [...Array(calendarOffset).fill(null), ...Array.from({length: calendarDays}, (_, i) => i + 1)];
  const selectedDayEntries = entries.filter(item => item.date === selectedCalendarDate);
  const selectedDayMeetings = meetingRecords.filter(item => item.date === selectedCalendarDate);
  const monthLabel = calendarMonth.toLocaleDateString(undefined, {month:"long", year:"numeric"});
  const reportMonthOptions = Array.from({length:12}, (_, index) => {
    const d = new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() - index);
    return {value:d.toISOString().slice(0,7), label:d.toLocaleDateString(undefined,{month:"long",year:"numeric"})};
  });
  const monthEntries = entries.filter(item => (item.date || "").slice(0,7) === selectedReportMonth);
  const monthMeetings = meetingRecords.filter(item => (item.date || "").slice(0,7) === selectedReportMonth);
  const monthActiveDays = new Set([...monthEntries.map(item=>item.date),...monthMeetings.map(item=>item.date)].filter(Boolean)).size;
  const monthReflections = [...monthEntries,...monthMeetings].filter(item => (item.notes || "").trim().length > 0).length;
  const monthWordCount = [...monthEntries,...monthMeetings].reduce((sum,item)=>sum+((item.notes || "").trim().split(/\\s+/).filter(Boolean).length),0);
  const monthLatest = [...monthEntries.map(item=>({...item,kind:"Bible study",label:item.passage})),...monthMeetings.map(item=>({...item,kind:"Meeting preparation",label:item.title}))].sort((a,b)=>(b.date||"").localeCompare(a.date||""))[0];
  const selectedReportLabel = reportMonthOptions.find(item=>item.value===selectedReportMonth)?.label || selectedReportMonth;
  const monthlyInsight = monthEntries.length + monthMeetings.length === 0
    ? "This month is a fresh page. Save a Bible study session or meeting note and your report will grow here."
    : monthActiveDays >= 8
      ? "You made time for spiritual activity on " + monthActiveDays + " different days. Keep building that steady rhythm."
      : "You recorded " + (monthEntries.length + monthMeetings.length) + " spiritual activities. Small, consistent steps add up.";

  return (
    <main className="page">
      <header className="top" id="home">
        <div className="mark">✦</div>
        <p className="eyebrow">YOUR PERSONAL STUDY SPACE</p>
        <h1>My Bible Journey</h1>
        <p className="intro">Make time for the Word. Keep track of what you learn.</p>
      </header>
      <nav className="feature-nav" aria-label="Main navigation">
        <div className="sidebar-brand"><span className="sidebar-mark">✦</span><span><strong>My Bible Journey</strong><small>Your personal study space</small></span></div>
        <p className="nav-group-label">YOUR JOURNEY</p>
        <a href="#overview"><span>◫</span> Overview</a><a href="#daily"><span>☀</span> Daily scripture</a><a href="#plan"><span>▤</span> Reading plan</a><a href="#calendar"><span>▦</span> Activity calendar</a>
        <p className="nav-group-label">STUDY TOOLS</p>
        <a href="#library"><span>▣</span> Bible library</a><a href="#memory"><span>◇</span> Memory cards</a><a href="#assistant"><span>✧</span> Study helper</a><a href="#references"><span>⌕</span> Cross-references</a><a href="#topics"><span>◎</span> Topic explorer</a><a href="#characters"><span>♙</span> Bible characters</a><a href="#quiz"><span>✎</span> Bible quiz</a>
        <p className="nav-group-label">MY RECORDS</p>
        <a href="#goals"><span>⚑</span> Spiritual goals</a><a href="#insights"><span>◷</span> Study insights</a><a href="#report"><span>▥</span> Monthly report</a><a href="#history"><span>▧</span> Study history</a>
      </nav>

      <section className="app-options" aria-label="App features">
        <div className="options-heading"><div><p className="eyebrow">EXPLORE YOUR SPACE</p><h2>What would you like to do?</h2><p>Choose a tool to continue your Bible journey.</p></div><span className="options-count">20 tools</span></div>
        <div className="option-group"><h3><span>🌱</span> Your journey</h3><div className="option-grid">
          <a className="app-option" href="#overview"><span className="option-icon mint">◫</span><strong>My progress</strong><small>See your reading, goals and study streak.</small><b>Open tool <i>↗</i></b></a>
          <a className="app-option" href="#daily"><span className="option-icon gold">☀</span><strong>Daily scripture</strong><small>Reflect on a scripture for today.</small><b>Open tool <i>↗</i></b></a>
          <a className="app-option" href="#plan"><span className="option-icon blue">▤</span><strong>Reading plan</strong><small>Follow your seven-day Bible plan.</small><b>Open tool <i>↗</i></b></a>
          <a className="app-option" href="#calendar"><span className="option-icon violet">▦</span><strong>Activity calendar</strong><small>Review your spiritual activity.</small><b>Open tool <i>↗</i></b></a>
          <a className="app-option" href="#timer"><span className="option-icon mint">◷</span><strong>Study timer</strong><small>Set aside focused time for Bible study.</small><b>Open tool <i>↗</i></b></a>
          <a className="app-option" href="#research"><span className="option-icon violet">⌕</span><strong>Research notebook</strong><small>Save questions, findings and Bible references.</small><b>Open tool <i>↗</i></b></a>
          <a className="app-option" href="#planner"><span className="option-icon blue">▦</span><strong>Weekly study planner</strong><small>Schedule study activities and track your week.</small><b>Open tool <i>↗</i></b></a>
          <a className="app-option" href="#bestie"><span className="option-icon violet">♡</span><strong>Bestie Connect</strong><small>Share goals, Bible plans and encouragement privately.</small><b>Open tool <i>↗</i></b></a>
          <a className="app-option" href="#groups"><span className="option-icon blue">👥</span><strong>Group Connect</strong><small>Create a Bible study circle and share with multiple friends.</small><b>Open tool <i>↗</i></b></a>
        </div></div>
        <div className="option-group"><h3><span>📚</span> Bible study tools</h3><div className="option-grid">
          <a className="app-option" href="#library"><span className="option-icon blue">▣</span><strong>Bible library</strong><small>Browse all 66 Bible books and chapters.</small><b>Open tool <i>↗</i></b></a>
          <a className="app-option" href="#memory"><span className="option-icon violet">◇</span><strong>Memory cards</strong><small>Practise remembering scriptures.</small><b>Open tool <i>↗</i></b></a>
          <a className="app-option" href="#assistant"><span className="option-icon mint">✧</span><strong>Study helper</strong><small>Use guided questions to study a passage.</small><b>Open tool <i>↗</i></b></a>
          <a className="app-option" href="#references"><span className="option-icon gold">⌕</span><strong>Cross-references</strong><small>Explore related Bible passages by theme.</small><b>Open tool <i>↗</i></b></a>
          <a className="app-option" href="#topics"><span className="option-icon mint">◎</span><strong>Topic explorer</strong><small>Find scriptures by life topic.</small><b>Open tool <i>↗</i></b></a>
          <a className="app-option" href="#characters"><span className="option-icon blue">♙</span><strong>Bible characters</strong><small>Learn from Bible accounts and examples.</small><b>Open tool <i>↗</i></b></a>
          <a className="app-option" href="#quiz"><span className="option-icon violet">✎</span><strong>Bible quiz</strong><small>Test what you know with three levels.</small><b>Open tool <i>↗</i></b></a>
        </div></div>
        <div className="option-group"><h3><span>🗂️</span> Personal records</h3><div className="option-grid">
          <a className="app-option" href="#goals"><span className="option-icon gold">⚑</span><strong>Spiritual goals</strong><small>Set goals and track your progress.</small><b>Open tool <i>↗</i></b></a>
          <a className="app-option" href="#insights"><span className="option-icon mint">◷</span><strong>Study insights</strong><small>Discover patterns in your study notes.</small><b>Open tool <i>↗</i></b></a>
          <a className="app-option" href="#report"><span className="option-icon blue">▥</span><strong>Monthly report</strong><small>Review your spiritual activity each month.</small><b>Open tool <i>↗</i></b></a>
          <a className="app-option" href="#history"><span className="option-icon violet">▧</span><strong>Study history</strong><small>Return to your saved study sessions.</small><b>Open tool <i>↗</i></b></a>
        </div></div>
        <div className="option-group account-option-group"><h3><span>⚙️</span> Account</h3><div className="option-grid"><a className="app-option" href="#account"><span className="option-icon blue">⚙</span><strong>Account &amp; sync</strong><small>Sign in and keep your Bible journey backed up.</small><b>Open tool <i>↗</i></b></a></div></div>
      </section>

      <section id="bestie" className="panel bestie-connect">
        <a className="tool-back" href="#home">← All tools</a>
        <p className="eyebrow">GROW TOGETHER, ONE DAY AT A TIME</p><h2>Bestie Connect 💜</h2>
        <p className="muted">A private shared space for you and your bestie. Your personal study journal, bookmarks and notes stay private.</p>
        {!session ? <div className="bestie-locked"><strong>Sign in to get started</strong><p>Create your own account, then invite your bestie to create a separate account and join you.</p><a className="bible-open" href="#account">Go to account &amp; sync</a></div>
        : bestieConnection?.status === "connected" ? <>
          <div className="bestie-connected"><span>💜</span><div><strong>Your bestie space is connected</strong><small>Only the two connected accounts can see shared posts.</small></div></div>
          <div className="bestie-profile-card">
            <div className="section-head"><div><p className="eyebrow">YOUR LITTLE CORNER</p><h3>Personal profiles ✨</h3></div><span className="count">👯</span></div>
            <p className="bestie-calendar-intro">Choose your display name and avatar. Your bestie will see your profile here, while your private study notes stay yours.</p>
            <div className="bestie-profile-pair">
              <div className={"bestie-profile-preview theme-"+(bestieProfiles.find(item=>item.user_id===session.user.id)?.theme || profileTheme)}><span className="bestie-profile-avatar">{bestieProfiles.find(item=>item.user_id===session.user.id)?.avatar || profileAvatar}</span><strong>{bestieProfiles.find(item=>item.user_id===session.user.id)?.display_name || profileName || "Your profile"}</strong><small>{myChallengeDays} challenge check-ins</small></div>
              <div className="bestie-profile-preview partner"><span className="bestie-profile-avatar">{bestieProfiles.find(item=>item.user_id!==session.user.id)?.avatar || "🌟"}</span><strong>{bestieProfiles.find(item=>item.user_id!==session.user.id)?.display_name || "Bestie"}</strong><small>{partnerChallengeDays} challenge check-ins</small></div>
            </div>
            <form className="bestie-profile-form" onSubmit={saveBestieProfile}>
              <label>Display name<input value={profileName} onChange={e=>setProfileName(e.target.value)} placeholder="What should your bestie call you?" maxLength={40} required /></label>
              <label>Pick your avatar</label>
              <div className="bestie-avatar-picker">{["💜","🌸","🦋","🌻","⭐","🐻","🧸","🌙","🔥","📖","🕊️","☀️"].map((avatar,index)=><button type="button" key={avatar+index} className={profileAvatar===avatar?"selected":""} aria-pressed={profileAvatar===avatar} onClick={()=>setProfileAvatar(avatar)}>{avatar}</button>)}</div>
              <label>Choose your profile theme</label>
              <div className="bestie-theme-picker">{profileThemes.map(theme=><button type="button" key={theme.id} className={profileTheme===theme.id?"selected":""} aria-pressed={profileTheme===theme.id} onClick={()=>setProfileTheme(theme.id)}><i style={{background:"linear-gradient(135deg,"+theme.colors[0]+","+theme.colors[1]+")"}}/><span>{theme.name}</span></button>)}</div>
              <div className="bestie-badge-collection">
                <div className="section-head"><div><p className="eyebrow">YOUR COLLECTION</p><h3>Achievement badges 🏅</h3></div><span className="count">{myAchievementBadges.filter(item=>item.earned).length}/{myAchievementBadges.length}</span></div>
                <div className="bestie-badge-grid">{myAchievementBadges.map(item=><div key={item.name} className={item.earned?"earned":""}><span>{item.earned?item.icon:"🔒"}</span><strong>{item.name}</strong><small>{item.detail}</small><b>{item.earned?"UNLOCKED":"LOCKED"}</b></div>)}</div>
                <div className="section-head bestie-partner-badge-head"><div><p className="eyebrow">BESTIE'S COLLECTION</p><h3>{bestieProfiles.find(item=>item.user_id!==session.user.id)?.display_name || "Your bestie"} 🏅</h3></div><span className="count">{partnerAchievementBadges.filter(item=>item.earned).length}/{partnerAchievementBadges.length}</span></div>
                <div className="bestie-badge-grid">{partnerAchievementBadges.map(item=><div key={item.name} className={item.earned?"earned":""}><span>{item.earned?item.icon:"🔒"}</span><strong>{item.name}</strong><small>{item.detail}</small><b>{item.earned?"UNLOCKED":"LOCKED"}</b></div>)}</div>
              </div>
              <button type="submit" disabled={bestieBusy || !profileName.trim()}>{bestieBusy?"Saving...":"Save my profile"}</button>
            </form>
          </div>

          <div className="bestie-live-chat">
            <div className="bestie-chat-heading"><div><span>💬 YOUR PRIVATE CHAT</span><strong>Bestie Live Chat</strong><small>Talk in real time, share little updates and stay connected.</small></div><b className={bestiePartnerOnline?"online":""}><i />{bestiePartnerOnline?"Online":"Offline"}</b></div>
            <div className="bestie-chat-window" aria-live="polite">
              {bestieChatMessages.length ? bestieChatMessages.map(item => {
                const mine = item.sender_id === session.user.id;
                const sender = bestieProfiles.find(profile => profile.user_id === item.sender_id);
                return <article key={item.id} className={mine?"mine":""}><span>{mine?(bestieProfiles.find(profile=>profile.user_id===session.user.id)?.avatar || profileAvatar):(sender?.avatar || "🌟")}</span><div><small>{mine?"You":(sender?.display_name || "Bestie")} · {new Date(item.created_at).toLocaleTimeString([], {hour:"numeric",minute:"2-digit"})}</small><p>{item.message}</p></div></article>;
              }) : <div className="bestie-chat-empty"><span>🫶</span><strong>Your chat starts here</strong><small>Send your bestie the first message.</small></div>}
            </div>
            <form className="bestie-chat-compose" onSubmit={sendBestieChat}>
              <textarea rows="2" maxLength={2000} value={bestieChatDraft} onChange={event=>setBestieChatDraft(event.target.value)} placeholder="Message your bestie..." required />
              <button type="submit" disabled={bestieChatSending || !bestieChatDraft.trim()}>{bestieChatSending?"Sending...":"Send ↗"}</button>
            </form>
            {bestieChatStatus && <small className="bestie-chat-status">{bestieChatStatus}</small>}
            <small className="bestie-chat-footnote">Live chat works while both of you are online. Messages are saved privately between your two connected accounts.</small>
          </div>

          <div className="bestie-memory-vault">
            <div className="bestie-memory-heading"><div><span>🫙 THE GOOD STUFF</span><strong>Bestie Memory Vault</strong><small>Keep the moments, milestones and messages you never want to lose.</small></div><b>{bestieMemoryEntries.length} SAVED</b></div>
            <form onSubmit={saveBestieMemory}>
              <label>Memory type<select value={bestieMemoryType} onChange={event=>setBestieMemoryType(event.target.value)}><option>Favourite moment</option><option>Funny memory</option><option>Spiritual milestone</option><option>Special message</option></select></label>
              <label>Save a memory<textarea rows="2" maxLength={1500} value={bestieMemoryDraft} onChange={event=>setBestieMemoryDraft(event.target.value)} placeholder="Remember when we... or a moment that meant a lot..." required /></label>
              <button type="submit" disabled={bestieMemorySaving || !bestieMemoryDraft.trim()}>{bestieMemorySaving?"Saving...":"Save to our vault 💜"}</button>
            </form>
            <div className="bestie-memory-list">
              {bestieMemoryEntries.length ? bestieMemoryEntries.slice(0,8).map(item=><article key={item.id}><span>{item.content.includes("| Funny memory |")?"😂":item.content.includes("| Spiritual milestone |")?"📖":item.content.includes("| Special message |")?"💌":"✨"}</span><div><small>{item.content.replace(/^MEMORY VAULT:\s*/,"").split(" | ").slice(0,2).join(" · ")}</small><p>{item.content.split(" | ").slice(2).join(" | ")}</p><b>{bestieProfiles.find(profile=>profile.user_id===item.author_id)?.display_name || (item.author_id===session.user.id?"You":"Bestie")}</b></div></article>) : <div className="bestie-memory-empty">Your shared memory shelf is waiting for its first moment. ✨</div>}
            </div>
            <small className="bestie-memory-footnote">Memories are saved in your private Bestie shared space and are visible to both connected accounts.</small>
          </div>

          <div className="bestie-daily-missions">
            <div className="bestie-missions-heading"><div><span>⚡ DAILY DUO QUEST</span><strong>Bestie mini missions</strong><small>Three tiny ways to grow spiritually and show up for each other.</small></div><b>{myTodayMissionIds.length + partnerTodayMissionIds.length}/6</b></div>
            <div className="bestie-mission-score">
              <div><strong>{myTodayMissionIds.length}/3</strong><small>Your missions</small></div>
              <div><strong>{partnerTodayMissionIds.length}/3</strong><small>Bestie's missions</small></div>
            </div>
            <div className="bestie-mission-list">
              {bestieDailyMissions.map(mission => {
                const mine=myTodayMissionIds.includes(mission.id), theirs=partnerTodayMissionIds.includes(mission.id);
                return <article key={mission.id} className={mine?"completed":""}><span>{mission.icon}</span><div><strong>{mission.title}</strong><small>{mine?"You completed this": "You: not yet"} · {theirs?"Bestie: done":"Bestie: pending"}</small></div><button type="button" onClick={()=>prepareBestieMission(mission)} disabled={bestieBusy || mine}>{mine?"✓ Done":"Do mission"}</button></article>;
              })}
            </div>
            <div className={duoDailyMissionComplete?"bestie-duo-reward unlocked":"bestie-duo-reward"}><span>💜</span><div><strong>{duoDailyMissionComplete?"DUO POWER UNLOCKED!":"Shared reward: Duo Power"}</strong><small>{duoDailyMissionComplete?"You both completed all three missions today. Celebrate your teamwork!":"Both of you complete all three missions to unlock today's shared reward."}</small></div></div>
            <small className="bestie-missions-note">Missions count when each person shares a matching update. Today's activity is based on the latest 50 shared posts.</small>
          </div>

          <div className="bestie-battle-board">
            <div className="bestie-battle-heading"><div><span>🏅 WEEKLY SHOWDOWN</span><strong>Bestie Battle Board</strong><small>A friendly scoreboard for your daily mini missions.</small></div><b>7 DAYS</b></div>
            <div className="bestie-battle-list">
              {bestieBattleBoard.map((person,index)=><article key={person.id || index} className={person.id===session?.user?.id?"mine":""}><span className="bestie-battle-rank">{index===0?"👑":"✨"}</span><span className="bestie-battle-avatar">{person.avatar}</span><div className="bestie-battle-person"><strong>{person.name}{person.id===session?.user?.id?" (You)":""}</strong><small>{person.missions} missions · {person.activeDays} active days</small><i><em style={{width:Math.min(100,person.points/105*100)+"%"}}/></i></div><b>{person.points}<small>PTS</small></b></article>)}
            </div>
            <div className="bestie-battle-result">{bestieBattleLeader?<><span>🏆</span><div><strong>{bestieBattleLeader.name} is leading this week!</strong><small>Keep encouraging each other. There is still time to catch up.</small></div></>:<><span>🤝</span><div><strong>{bestieBattleBoard[0]?.points===0?"The scoreboard is waiting!":"It's a tie!"}</strong><small>{bestieBattleBoard[0]?.points===0?"Complete a mini mission to earn your first 5 points.":"You are sharing the lead. Keep going together!"}</small></div></>}</div>
            <small className="bestie-battle-note">Each shared mini mission earns 5 points. Scores cover the last 7 days and use the latest 50 shared posts.</small>
          </div>

          <div className="bestie-mystery-box">
            <div className="bestie-mystery-heading"><div><span>🎁 SURPRISE DROP</span><strong>Bestie Mystery Box</strong><small>Earn surprise moments together as your mission points grow.</small></div><b>{bestieMysteryOpened}/{bestieMysteryBoxesEarned} OPENED</b></div>
            <div className="bestie-mystery-progress"><i style={{width:Math.min(100,bestieMysteryTotalPoints/60*100)+"%"}} /></div>
            <div className="bestie-mystery-rewards">
              {bestieMysteryRewards.map((reward,index)=><div key={reward.name} className={index<bestieMysteryOpened?"opened":index<bestieMysteryBoxesEarned?"ready":""}><span>{index<bestieMysteryOpened?"✨":"🔒"}</span><div><strong>{reward.name}</strong><small>{reward.points} combined points</small></div><b>{index<bestieMysteryOpened?"Opened":index<bestieMysteryBoxesEarned?"Ready":"Locked"}</b></div>)}
            </div>
            <button type="button" onClick={openBestieMysteryBox} disabled={!bestieMysteryCanOpen || bestieBusy}>{bestieMysteryCanOpen?"🎁 Open your surprise":"Keep earning together"}</button>
            <small className="bestie-mystery-note">Every 15 combined weekly mission points unlocks a box. Opening prepares a surprise post in your Bestie composer so you can add your reaction before sharing. Progress uses the latest 50 shared updates.</small>
          </div>
          <div className="bestie-challenge-card">
            <div className="bestie-challenge-top"><span>🏆</span><div><strong>7-Day Bible Reading Challenge</strong><small>Build a reading rhythm together, one day at a time.</small></div></div>
            {activeBestieChallenge ? <>
              <div className="bestie-challenge-progress"><div><strong>{Math.min(bestieChallengeCheckins,7)} / 7 days</strong><small>Shared check-ins logged</small></div><div className="bestie-challenge-track"><i style={{width:(Math.min(bestieChallengeCheckins,7)/7*100)+"%"}} /></div></div>
              <button type="button" onClick={checkInBestieChallenge} disabled={bestieBusy || bestieChallengeCheckins>=7}>{bestieChallengeCheckins>=7?"✓ Challenge completed":"📖 Log next check-in"}</button>
              <small className="challenge-reading">Next reading: {bestieChallengePlan[Math.min(bestieChallengeCheckins,6)]}</small>
            </> : <><p>Read Genesis 1, Psalm 19, Proverbs 3, Matthew 5–6, Luke 15 and John 17 across seven days. Share a lesson after each reading.</p><button type="button" onClick={shareBestieChallenge} disabled={bestieBusy}>Start challenge together ✨</button></>}
          </div>
          <div className="bestie-achievements">
            <div className="section-head"><div><p className="eyebrow">YOUR TEAM STATS</p><h3>Bestie achievements ✨</h3></div><span className="count">🏅</span></div>
            <div className="bestie-score-grid">
              <div><strong>{myChallengeDays}</strong><small>Your check-ins</small></div>
              <div><strong>{partnerChallengeDays}</strong><small>Bestie's check-ins</small></div>
              <div><strong>{Math.min(recentChallengeDays,7)}</strong><small>Active reading days</small></div>
            </div>
            <div className="bestie-badges">
              <span className={myChallengeDays>0?"earned":""}>🌱 First step</span>
              <span className={myChallengeDays>=3?"earned":""}>🔥 3 check-ins</span>
              <span className={myChallengeDays>=7?"earned":""}>🏆 7-day reader</span>
              <span className={bestieChallengeCheckins>=7?"earned":""}>💜 Team finish</span>
            </div>
          </div>
          <div className="bestie-calendar-card">
            <div className="section-head"><div><p className="eyebrow">YOUR SHARED RHYTHM</p><h3>Bestie activity calendar 📅</h3></div><span className="count">{bestieTogetherDays}/7</span></div>
            <p className="bestie-calendar-intro">Every shared encouragement, goal or reading update counts as a little step forward.</p>
            <div className="bestie-calendar-grid">
              {bestieActivityWeek.map(day=><div className="bestie-calendar-day" key={day.dateKey}>
                <small>{day.label}</small><strong>{day.day}</strong>
                <div className="bestie-calendar-dots"><i className={day.mine?"you active":"you"} /><i className={day.partner?"partner active":"partner"} /></div>
                <span>{day.mine&&day.partner?"Together":day.mine?"You":day.partner?"Bestie":"—"}</span>
              </div>)}
            </div>
            <div className="bestie-calendar-legend"><span><i className="you active"/> You</span><span><i className="partner active"/> Bestie</span></div>
            <div className="bestie-calendar-summary"><div><strong>{bestieActiveDays}</strong><small>Active days</small></div><div><strong>{bestieTogetherDays}</strong><small>Days together</small></div><div><strong>{bestieUpdates.length}</strong><small>Recent shared posts</small></div></div>
            <small className="bestie-calendar-note">Based on the latest shared updates available in your Bestie space.</small>
          </div>
          <div className="bestie-milestone-card">
            <div className="bestie-milestone-sparkle" aria-hidden="true">✦ ✧ ✦</div>
            <div className="section-head"><div><p className="eyebrow">LITTLE WINS, BIG GROWTH</p><h3>Milestone celebrations 🎉</h3></div><span className="count">{bestieRecordedActivityDays} days</span></div>
            {bestieUnlockedMilestones.length>0 ? <div className="bestie-milestone-celebration"><span className="bestie-milestone-trophy">🎊</span><div><strong>{bestieUnlockedMilestones[bestieUnlockedMilestones.length-1].name} unlocked!</strong><p>{bestieUnlockedMilestones[bestieUnlockedMilestones.length-1].reward}. Keep encouraging each other!</p></div></div> : <p className="bestie-milestone-intro">Your first reward is waiting. Every shared update helps you get there.</p>}
            <div className="bestie-milestone-track"><span style={{width:bestieMilestoneProgress+"%"}} /></div>
            <p className="bestie-milestone-next">{bestieNextMilestone ? bestieNextMilestone.days-bestieRecordedActivityDays+" more active "+(bestieNextMilestone.days-bestieRecordedActivityDays===1?"day":"days")+" to unlock "+bestieNextMilestone.name+" "+bestieNextMilestone.icon : "All four milestones unlocked. You two are a brilliant team! 💜"}</p>
            <div className="bestie-milestone-rewards">{bestieMilestones.map(item=><div key={item.days} className={bestieRecordedActivityDays>=item.days?"unlocked":""}><span>{item.icon}</span><strong>{item.days} days</strong><small>{item.name}</small><b>{bestieRecordedActivityDays>=item.days?"UNLOCKED":"LOCKED"}</b></div>)}</div>
            <small className="bestie-calendar-note">Milestones count distinct dates with shared activity in the latest 50 updates available in your Bestie space.</small>
          </div>
          <div className="bestie-weekly-card">
            <div className="section-head"><div><p className="eyebrow">THIS WEEK</p><h3>Shared spiritual goals 🎯</h3></div></div>
            {weeklySharedGoals.length ? weeklySharedGoals.map(goal=><article className="bestie-weekly-goal" key={goal.id}><small>{goal.author_id===session.user.id?"You":"Your bestie"} · {new Date(goal.created_at).toLocaleDateString()}</small><p>{goal.content}</p></article>) : <p className="muted empty-small">No weekly goals yet. Use “Set a goal” below to add your first one.</p>}
          </div>
                    <div className="bestie-starters">
            <div><strong>Quick starters</strong><small>Tap one to shape your next shared update.</small></div>
            <div className="bestie-starter-actions">
              <button type="button" onClick={()=>{setBestieKind("encouragement");setBestieMessage("A little encouragement for today: ");}}>💜 Encourage</button>
              <button type="button" onClick={()=>{setBestieKind("shared_goal");setBestieMessage("Our shared goal this week: \nHow we can support each other: ");}}>🎯 Set a goal</button>
              <button type="button" onClick={()=>{setBestieKind("reading_plan");setBestieMessage("Today's Bible reading: \nOne thing I learned: \nA thought to share: ");}}>📖 Reading check-in</button>
            </div>
          </div>
          <form className="bestie-compose" onSubmit={postBestieUpdate}>
            <label>Share something together<select value={bestieKind} onChange={e=>setBestieKind(e.target.value)}><option value="encouragement">Words of encouragement</option><option value="shared_goal">A shared spiritual goal</option><option value="reading_plan">Bible reading plan update</option></select></label>
            <label>Your message<textarea rows="3" value={bestieMessage} onChange={e=>setBestieMessage(e.target.value)} placeholder="Encourage your bestie or share a goal..." required /></label>
            <button type="submit" disabled={bestieBusy || !bestieMessage.trim()}>{bestieBusy?"Sharing...":"Share with my bestie"}</button>
          </form>
          <div className="bestie-feed"><div className="section-head"><div><p className="eyebrow">YOUR SHARED SPACE</p><h3>Updates</h3></div><span className="count">{bestieUpdates.length}</span></div>
            <div className="bestie-filters" aria-label="Filter shared updates">
              {[["all","Everything"],["encouragement","Encouragement"],["shared_goal","Goals"],["reading_plan","Reading"]].map(([value,label])=><button type="button" key={value} className={bestieFilter===value?"active":""} aria-pressed={bestieFilter===value} onClick={()=>setBestieFilter(value)}>{label}</button>)}
            </div>
            {bestieUpdates.filter(item=>bestieFilter==="all" || item.update_type===bestieFilter).length ? bestieUpdates.filter(item=>bestieFilter==="all" || item.update_type===bestieFilter).map(item=><article className="bestie-post" key={item.id}><small>{item.author_id===session.user.id?"You":"Your bestie"} · {item.update_type==="shared_goal"?"Shared goal":item.update_type==="reading_plan"?"Reading plan":"Encouragement"} · {new Date(item.created_at).toLocaleString()}</small><p>{item.content}</p></article>) : <p className="muted empty-small">{bestieUpdates.length ? "Nothing in this category yet. Share the first update!" : "Your shared space is ready. Send your first encouragement!"}</p>}
          </div>
        </> : <>
          {bestieConnection?.status === "pending" && bestieConnection.owner_id === session.user.id ? <div className="bestie-invite"><strong>Your invite code</strong><div className="bestie-code">{bestieInviteCode || bestieConnection.invite_code}</div><p>Send this code privately to your bestie. They must sign in to their own account and enter it below.</p><button type="button" className="secondary" onClick={()=>{navigator.clipboard?.writeText(bestieInviteCode || bestieConnection.invite_code);setBestieStatus("Invite code copied.");}}>Copy invite code</button></div>
          : <div className="bestie-invite"><strong>Connect with your bestie</strong><p>Create a private invite code, or enter a code your bestie has shared with you.</p><button type="button" onClick={createBestieInvite} disabled={bestieBusy}>{bestieBusy?"Creating...":"Create my invite code"}</button></div>}
          <form className="bestie-join" onSubmit={joinBestieSpace}><label>Have an invite code?<input value={bestieJoinCode} onChange={e=>setBestieJoinCode(e.target.value.toUpperCase())} placeholder="Enter your bestie's code" maxLength={12}/></label><button type="submit" className="secondary" disabled={bestieBusy || !bestieJoinCode.trim()}>Join bestie space</button></form>
        </>}
        {bestieStatus && <p className="bestie-status" role="status">{bestieStatus}</p>}
        <p className="bible-footnote">Both people need separate accounts. Never share your password. Personal notes remain private; only messages you post here are shared.</p>
      </section>


      <section id="groups" className="panel group-connect">
        <a className="tool-back" href="#home">← All tools</a>
        <p className="eyebrow">MORE FRIENDS, MORE BIBLE STUDY</p>
        <h2>Group Connect 👥</h2>
        <p className="muted">Create a Bible study circle, invite multiple friends, share reading plans and encourage one another. Your private journal stays private.</p>
        {!session ? <div className="group-empty"><strong>Sign in to start a group</strong><p>Everyone joins with their own account. Only invited group members can see the group's posts.</p><a className="bible-open" href="#account">Go to account &amp; sync</a></div> : <>
          <div className="group-create-card"><div><strong>Start a new group ✨</strong><small>Give your Bible study circle a name.</small></div>
            <form onSubmit={createBibleGroup}><input value={groupNameInput} onChange={e=>setGroupNameInput(e.target.value)} placeholder="e.g. Faith Builders" maxLength={50} required /><button type="submit" disabled={groupBusy || groupNameInput.trim().length<2}>{groupBusy?"Creating...":"Create group"}</button></form>
          </div>
          <form className="group-join-form" onSubmit={joinBibleGroup}><label>Got an invite code? <input value={groupJoinCode} onChange={e=>setGroupJoinCode(e.target.value.toUpperCase())} placeholder="Enter group code" maxLength={12}/></label><button type="submit" className="secondary" disabled={groupBusy || !groupJoinCode.trim()}>Join a group</button></form>
          {groupInviteCode && <div className="group-invite"><small>YOUR LATEST GROUP INVITE CODE</small><strong>{groupInviteCode}</strong><button type="button" className="secondary" onClick={()=>{navigator.clipboard?.writeText(groupInviteCode);setGroupStatus("Group invite code copied.");}}>Copy code</button></div>}
          {groupSpaces.length ? <>
            <div className="group-switcher"><label>Your groups <select value={activeGroupId} onChange={e=>{setActiveGroupId(e.target.value);setGroupInviteCode(groupSpaces.find(group=>group.id===e.target.value)?.invite_code || "");}}>{groupSpaces.map(group=><option key={group.id} value={group.id}>{group.name}</option>)}</select></label><span>{groupMembers.length} members</span></div>
            <div className="group-members"><strong>Who's in the circle</strong><div>{groupMembers.map(member=><span key={member.user_id}><i>{member.profile?.avatar || "💜"}</i>{member.user_id===session.user.id?"You":member.profile?.display_name || "Group member"}{member.role==="owner"?" · Admin":""}</span>)}</div></div>
            <div className="group-starters"><strong>Quick share</strong><div><button type="button" onClick={()=>{setGroupKind("reading_plan");setGroupMessage("Today's reading: \nOne thing I learned: \nA question for the group: ");}}>📖 Reading</button><button type="button" onClick={()=>{setGroupKind("shared_goal");setGroupMessage("Our group goal this week: \nHow we can help each other: ");}}>🎯 Group goal</button><button type="button" onClick={()=>{setGroupKind("encouragement");setGroupMessage("A little encouragement for everyone: ");}}>💜 Encourage</button></div></div>
            <div className="group-challenge-card">
              <div className="group-challenge-heading"><span>🔥 SQUAD CHALLENGE</span><strong>{groupChallengeTitle}</strong><p>Read together, share one lesson, and help the whole circle keep going.</p></div>
              {!groupChallengeActive ? <button type="button" onClick={startGroupChallenge} disabled={groupBusy}>Start the 7-day challenge</button> : <>
                <div className="group-challenge-stats"><span><strong>{groupChallengeCheckins.length}</strong><small>Check-ins</small></span><span><strong>{groupChallengeParticipants}/{groupMembers.length}</strong><small>Members joined</small></span><span><strong>{groupChallengeDayCounts.filter(count=>count>0).length}/7</strong><small>Days covered</small></span></div>
                <div className="group-challenge-days">{groupChallengePlan.map((reading,index)=><div className={groupChallengeDayCounts[index]>0?"completed":""} key={reading}><span>{groupChallengeDayCounts[index]>0?"✓":index+1}</span><div><strong>Day {index+1}</strong><small>{reading}</small></div><small>{groupChallengeDayCounts[index]} check-ins</small></div>)}</div>
                {groupChallengeNextDay<=7 ? <div className="group-challenge-checkin"><label>Your next reading: Day {groupChallengeNextDay} · {groupChallengePlan[groupChallengeNextDay-1]}<textarea rows="3" value={groupChallengeLesson} onChange={e=>setGroupChallengeLesson(e.target.value)} placeholder="What stood out to you? Share one thought with the group..." /></label><button type="button" onClick={checkInGroupChallenge} disabled={groupBusy || !groupChallengeLesson.trim()}>Share my Day {groupChallengeNextDay} check-in</button></div> : <p className="group-challenge-finished">🎉 You have completed all seven readings! Keep encouraging your group.</p>}
                <div className="group-achievements"><strong>Squad achievements</strong><div>{groupAchievementList.map(item=><span className={groupChallengeCheckins.length>=item.target?"earned":""} key={item.title}>{item.icon} {item.title} <small>{groupChallengeCheckins.length>=item.target?"Unlocked":item.target+" check-ins"}</small></span>)}</div></div>
              </>}
              <p className="group-challenge-note">Progress is based on the latest 60 group updates. Each day is marked covered when at least one member checks in.</p>
            </div>
            <div className="group-leaderboard">
              <div className="group-leaderboard-heading"><div><span>🏆 SQUAD SCOREBOARD</span><strong>Group progress board</strong><small>Celebrate consistency, not competition.</small></div><b>{groupLeaderboard.length} {groupLeaderboard.length===1?"member":"members"}</b></div>
              {groupLeaderboard.length ? <div className="group-leaderboard-list">{groupLeaderboard.map((member,index)=><article className={member.user_id===session.user.id?"current-member":""} key={member.user_id}>
                <span className="group-rank">{index===0?"👑":index===1?"🥈":index===2?"🥉":index+1}</span>
                <span className="group-member-avatar">{member.profile?.avatar || "💜"}</span>
                <div className="group-member-progress"><div><strong>{member.user_id===session.user.id?"You":member.profile?.display_name || "Group member"}</strong><small>{member.badge}</small></div><div className="group-progress-track"><i style={{width:(member.completedDays/7*100)+"%"}} /></div><small>{member.completedDays}/7 days · {member.checkinCount} check-ins · {member.points} pts</small></div>
              </article>)}</div> : <p className="group-leaderboard-empty">Your squad's first check-in will start the scoreboard. 🌱</p>}
              <small className="group-leaderboard-footnote">Based on each member's check-ins in the latest 60 group updates.</small>
            </div>
            <section className="group-rewards-centre">
              <div className="group-rewards-top"><div><span>🎁 GROUP REWARDS</span><h3>Squad Rewards Centre</h3><p>Earn points by showing up, sharing scripture and encouraging your people.</p></div><div className="group-points-wallet"><strong>{myGroupRewardPoints}</strong><small>YOUR POINTS</small></div></div>
              <div className="group-points-guide"><span>📖 Challenge check-in <b>+10</b></span><span>📝 Other Bible reading <b>+7</b></span><span>💌 Encouragement <b>+5</b></span><span>🎯 Shared goal <b>+3</b></span></div>
              <div className="group-reward-grid">{groupRewardCatalog.map(reward=><article className={myGroupRewardPoints>=reward.points?"unlocked":""} key={reward.title}><span>{reward.icon}</span><div><strong>{reward.title}</strong><small>{reward.description}</small></div><b>{myGroupRewardPoints>=reward.points?"✓ Unlocked":reward.points+" pts"}</b></article>)}</div>
              <small className="group-rewards-note">Points are earned from your group's latest 60 updates. Rewards are virtual app achievements, not cash or purchasable items.</small>
            </section>
            <form className="group-compose" onSubmit={postBibleGroupUpdate}><label>Post to your group <select value={groupKind} onChange={e=>setGroupKind(e.target.value)}><option value="encouragement">Encouragement</option><option value="shared_goal">Shared goal</option><option value="reading_plan">Reading plan</option></select></label><textarea rows="3" value={groupMessage} onChange={e=>setGroupMessage(e.target.value)} placeholder="Share a scripture, lesson, goal or encouragement..." required /><button type="submit" disabled={groupBusy || !groupMessage.trim()}>{groupBusy?"Sharing...":"Share with group"}</button></form>
            <div className="group-feed"><div className="section-head"><div><p className="eyebrow">THE GROUP WALL</p><h3>Recent updates</h3></div><span className="count">{groupUpdates.length}</span></div>
              {groupUpdates.length ? groupUpdates.map(item=><article key={item.id}><small>{item.author_id===session.user.id?"You":groupMembers.find(member=>member.user_id===item.author_id)?.profile?.display_name || "Group member"} · {item.update_type==="reading_plan"?"Bible reading":item.update_type==="shared_goal"?"Group goal":"Encouragement"} · {new Date(item.created_at).toLocaleString()}</small><p>{item.content}</p></article>) : <p className="muted empty-small">Your group wall is ready. Share the first thought! 🌱</p>}
            </div>
          </> : <div className="group-empty"><strong>Your group space is waiting 🌱</strong><p>Create a group above or join one with an invite code. You can belong to more than one group.</p></div>}
        </>}
        {groupStatus && <p className="group-status" role="status">{groupStatus}</p>}
        <p className="bible-footnote">Group invite codes are for people you trust. Members can see group posts and the member list, but not one another's private study journals.</p>
      </section>

      <section id="research" className="panel research-notebook">
        <a className="tool-back" href="#home">← All tools</a>
        <p className="eyebrow">YOUR PERSONAL RESEARCH SPACE</p>
        <h2>Personal research notebook</h2>
        <p className="muted">Capture a Bible question, record what you discover, and keep the scriptures and conclusions together.</p>
        <form className="research-form" onSubmit={async (event) => {
          event.preventDefault();
          if (!researchTitle.trim() || !researchQuestion.trim()) return;
          const item = {id: crypto.randomUUID(), title: researchTitle.trim(), question: researchQuestion.trim(), references: researchReferences.trim(), findings: researchFindings.trim(), conclusion: researchConclusion.trim(), date: new Date().toISOString().slice(0,10)};
          const next = [item, ...researchNotes];
          setResearchNotes(next);
          appStorageSet("bible-research-notes", JSON.stringify(next));
          const summary = ["Research question: " + item.question, "Bible references: " + (item.references || "Not added"), "Findings: " + (item.findings || "Not added"), "Conclusion: " + (item.conclusion || "Not added")].join("\\n\\n");
          const journalEntry = {id:item.id, passage:"Research: " + item.title, date:item.date, notes:summary};
          saveLocal([journalEntry, ...entries]);
          if (session && supabase) {
            const {error} = await supabase.from("study_entries").insert({id:item.id,user_id:session.user.id,passage:journalEntry.passage,study_date:item.date,notes:summary});
            setAuthMessage(error ? "Notebook saved on this device. Cloud backup needs attention: " + error.message : "Research note saved and synced.");
          } else setAuthMessage("Research note saved on this device. Sign in to sync it across devices.");
          setResearchTitle(""); setResearchQuestion(""); setResearchReferences(""); setResearchFindings(""); setResearchConclusion("");
        }}>
          <label>Research title<input value={researchTitle} onChange={event=>setResearchTitle(event.target.value)} placeholder="e.g. What does loyalty mean?" required /></label>
          <label>Question to research<textarea value={researchQuestion} onChange={event=>setResearchQuestion(event.target.value)} placeholder="What question do you want to answer?" rows="2" required /></label>
          <label>Bible references<input value={researchReferences} onChange={event=>setResearchReferences(event.target.value)} placeholder="e.g. Ruth 1:16, 17; Proverbs 17:17" /></label>
          <label>Research findings<textarea value={researchFindings} onChange={event=>setResearchFindings(event.target.value)} placeholder="Record the points you discover..." rows="4" /></label>
          <label>My conclusion<textarea value={researchConclusion} onChange={event=>setResearchConclusion(event.target.value)} placeholder="What have you learned?" rows="3" /></label>
          <button type="submit">Save research note</button>
        </form>
        <div className="research-saved">
          <div className="section-head"><div><p className="eyebrow">YOUR COLLECTION</p><h3>Saved research</h3></div><span className="count">{researchNotes.length}</span></div>
          <input aria-label="Search saved research" value={researchSearch} onChange={event=>setResearchSearch(event.target.value)} placeholder="Search titles, questions, references..." />
          {researchNotes.filter(item=>[item.title,item.question,item.references,item.findings,item.conclusion].join(" ").toLowerCase().includes(researchSearch.toLowerCase())).length === 0
            ? <p className="empty">{researchNotes.length ? "No research notes match that search." : "Your research collection is empty. Save your first question above."}</p>
            : researchNotes.filter(item=>[item.title,item.question,item.references,item.findings,item.conclusion].join(" ").toLowerCase().includes(researchSearch.toLowerCase())).map(item=><article className="research-item" key={item.id}>
                <div className="research-item-head"><div><small>{item.date}</small><h4>{item.title}</h4></div><button type="button" className="secondary" onClick={()=>{const next=researchNotes.filter(note=>note.id!==item.id);setResearchNotes(next);appStorageSet("bible-research-notes",JSON.stringify(next));}}>Delete</button></div>
                <p><strong>Question</strong>{item.question}</p>
                {item.references && <p><strong>Bible references</strong>{item.references}</p>}
                {item.findings && <p><strong>Findings</strong>{item.findings}</p>}
                {item.conclusion && <p><strong>Conclusion</strong>{item.conclusion}</p>}
              </article>)}
        </div>
        <p className="bible-footnote">Your research notebook is saved on this device and backed up to your account whenever cloud sync is active.</p>
      </section>

      <section id="planner" className="panel weekly-planner">
        <a className="tool-back" href="#home">← All tools</a>
        <p className="eyebrow">MAKE A LITTLE SPACE EACH DAY</p>
        <h2>Weekly study planner</h2>
        <p className="muted">Choose what you want to study, set a day for it, and tick it off when you finish.</p>
        <form className="planner-add" onSubmit={event=>{event.preventDefault();if(!plannerTaskText.trim())return;const next=[{id:crypto.randomUUID(),title:plannerTaskText.trim(),date:plannerTaskDate,done:false},...plannerTasks];setPlannerTasks(next);appStorageSet("bible-weekly-planner",JSON.stringify(next));setPlannerTaskText("");}}>
          <label>Study activity<input value={plannerTaskText} onChange={event=>setPlannerTaskText(event.target.value)} placeholder="e.g. Prepare Watchtower study" required /></label>
          <label>Plan for<input type="date" value={plannerTaskDate} onChange={event=>setPlannerTaskDate(event.target.value)} required /></label>
          <button type="submit">Add to my week</button>
        </form>
        <div className="planner-summary">
          <div><strong>{plannerTasks.filter(task=>task.done).length}</strong><small>Completed</small></div>
          <div><strong>{plannerTasks.filter(task=>!task.done).length}</strong><small>Still to do</small></div>
          <div><strong>{plannerTasks.length ? Math.round(plannerTasks.filter(task=>task.done).length/plannerTasks.length*100) : 0}%</strong><small>Progress</small></div>
        </div>
        <div className="planner-progress"><span style={{width:(plannerTasks.length ? plannerTasks.filter(task=>task.done).length/plannerTasks.length*100 : 0)+"%"}} /></div>
        <div className="planner-week">
          {Array.from({length:7},(_,index)=>{const now=new Date();const monday=new Date(now);monday.setDate(now.getDate()-((now.getDay()+6)%7));monday.setHours(0,0,0,0);const day=new Date(monday);day.setDate(monday.getDate()+index);const key=day.getFullYear()+"-"+String(day.getMonth()+1).padStart(2,"0")+"-"+String(day.getDate()).padStart(2,"0");const tasks=plannerTasks.filter(task=>task.date===key);return <section className="planner-day" key={key}><div className="planner-day-head"><div><small>{day.toLocaleDateString(undefined,{weekday:"long"})}</small><strong>{day.toLocaleDateString(undefined,{month:"short",day:"numeric"})}</strong></div><span>{tasks.filter(task=>task.done).length}/{tasks.length}</span></div>{tasks.length===0?<p className="planner-empty">Nothing planned yet</p>:tasks.map(task=><div className={"planner-task"+(task.done?" completed":"")} key={task.id}><label><input type="checkbox" checked={task.done} onChange={event=>{const next=plannerTasks.map(item=>item.id===task.id?{...item,done:event.target.checked}:item);setPlannerTasks(next);appStorageSet("bible-weekly-planner",JSON.stringify(next));}}/><span>{task.title}</span></label><button type="button" className="secondary" aria-label={"Delete "+task.title} onClick={()=>{const next=plannerTasks.filter(item=>item.id!==task.id);setPlannerTasks(next);appStorageSet("bible-weekly-planner",JSON.stringify(next));}}>×</button></div>)}</section>;})}
        </div>
        <p className="bible-footnote">Your planner is saved on this device and backed up to your account whenever cloud sync is active. Tasks scheduled outside the current week remain saved and will appear when their week comes around.</p>
      </section>

      <section id="timer" className="panel study-timer">
        <a className="tool-back" href="#home">← All tools</a>
        <p className="eyebrow">MAKE ROOM FOR THE WORD</p>
        <h2>Focused Bible study</h2>
        <p className="muted">Choose a time, put distractions aside, and give your study session your full attention.</p>
        <div className="timer-face" role="timer" aria-live="off">
          <strong>{String(Math.floor(timerSeconds / 60)).padStart(2, "0")}:{String(timerSeconds % 60).padStart(2, "0")}</strong>
          <span>{timerComplete ? "Session complete" : timerRunning ? "Stay focused" : "Ready when you are"}</span>
        </div>
        <div className="timer-presets" aria-label="Study time presets">
          {[10,20,30,45].map(minutes => <button type="button" key={minutes} className={timerDuration === minutes * 60 ? "timer-preset active" : "timer-preset"} disabled={timerRunning} onClick={() => {setTimerDuration(minutes * 60);setTimerSeconds(minutes * 60);setTimerComplete(false);}}>{minutes} min</button>)}
        </div>
        <div className="timer-actions">
          <button type="button" onClick={() => {if(timerSeconds === 0){setTimerSeconds(timerDuration);setTimerComplete(false);}setTimerRunning(value => !value);}}>{timerRunning ? "Pause" : timerSeconds === 0 ? "Start again" : "Start study"}</button>
          <button type="button" className="secondary" onClick={() => {setTimerRunning(false);setTimerSeconds(timerDuration);setTimerComplete(false);}}>Reset</button>
        </div>
        {timerComplete && <p className="timer-finish" role="status">Well done. Take a moment to note one thing you learned from your study.</p>}
        <p className="bible-footnote">The timer runs on this device. You can pause or reset it at any time.</p>
      </section>

      <section id="account" className="panel auth">
        <a className="tool-back" href="#home">← All tools</a>
        <div className="section-head">
          <div><p className="eyebrow">YOUR ACCOUNT</p><h2>{session ? "Welcome back" : "Sign in or create an account"}</h2></div>
          {session && <button className="quiet" onClick={signOut}>Sign out</button>}
        </div>
        {recoveryMode ? (
          <form onSubmit={saveNewPassword} className="auth-form">
            <p className="muted">Choose a new password for your Bible Journey account.</p>
            <label>New password<input type="password" value={newPassword} onChange={e=>setNewPassword(e.target.value)} placeholder="At least 8 characters" minLength={8} required /></label>
            <label>Confirm new password<input type="password" value={confirmNewPassword} onChange={e=>setConfirmNewPassword(e.target.value)} placeholder="Enter the new password again" minLength={8} required /></label>
            <button type="submit">Save new password</button>
            {authMessage && <p className="notice" role="status">{authMessage}</p>}
          </form>
        ) : session ? <><p className="muted">Signed in as {session.user.email}</p><p className="sync-status">{loadingEntries ? "Connecting to cloud storage…" : cloudReady ? "✓ Your study history is synced with your account" : "Cloud sync needs attention."}</p>{authMessage && <p className="notice sync-message" role="status">{authMessage}</p>}</> : (
          <form onSubmit={signIn} className="auth-form">
            <label>Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required /></label>
            <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" required minLength={6} /></label>
            <div className="actions"><button type="submit">Sign in</button><button type="button" className="secondary" onClick={signUp}>Create account</button></div>
            <button type="button" className="quiet" onClick={requestPasswordReset}>Forgot password?</button>
            <button type="button" className="quiet" onClick={resendSignupConfirmation}>Resend verification email</button>
            {authMessage && <p className="notice" role="status">{authMessage}</p>}
          </form>
        )}
      </section>


      <section id="overview" className="panel progress-dashboard">
        <a className="tool-back" href="#home">← All tools</a>
        <p className="eyebrow">YOUR JOURNEY AT A GLANCE</p>
        <h2>My spiritual progress</h2>
        <div className="progress-grid">
          <article className="progress-tile"><span>📖</span><strong>{readingPercent}%</strong><small>Bible reading progress</small><div className="progress-track"><i style={{width: readingPercent + "%"}} /></div><small>{readChapters.length} of {totalBibleChapters} chapters</small></article>
          <article className="progress-tile"><span>🔥</span><strong>{studyStreak}</strong><small>Day study streak</small><small>{studyStreak === 1 ? "Keep the rhythm going" : studyStreak > 1 ? "Wonderful consistency" : "Start a fresh streak today"}</small></article>
          <article className="progress-tile"><span>🎯</span><strong>{completedGoals}/{spiritualGoals.length}</strong><small>Goals completed</small><small>{spiritualGoals.length ? "Keep moving forward" : "Add your first goal below"}</small></article>
          <article className="progress-tile"><span>🔖</span><strong>{bookmarks.length}</strong><small>Saved scriptures</small><small>Verses to revisit and reflect on</small></article>
        </div>
      </section>

      <section id="insights" className="panel study-insights">
        <a className="tool-back" href="#home">← All tools</a>
        <p className="eyebrow">YOUR PERSONAL STUDY PATTERNS</p>
        <h2>Personal study insights</h2>
        <p className="muted plan-intro">A snapshot of what your saved study sessions reveal. Your insights update as you add notes and passages.</p>
        <div className="insights-grid">
          <article className="insight-card"><span>📝</span><strong>{studyCount}</strong><small>Study sessions saved</small></article>
          <article className="insight-card"><span>💡</span><strong>{reflectionCount}</strong><small>Sessions with reflections</small></article>
          <article className="insight-card"><span>✍️</span><strong>{averageStudyWords}</strong><small>Average words in study notes</small></article>
          <article className="insight-card"><span>📚</span><strong>{favouriteStudyBook || "Not yet"}</strong><small>Most revisited book in passage titles</small></article>
        </div>
        <div className="insight-message"><strong>Your study insight</strong><p>{studyInsight}</p></div>
        {latestStudy ? <div className="insight-latest"><small>YOUR LATEST SAVED STUDY</small><strong>{latestStudy.passage}</strong><span>{latestStudy.date}</span></div> : <p className="muted empty-small">Save a study session to see your latest passage here.</p>}
        <p className="bible-footnote">Insights are calculated from your saved study journal and meeting notes on this device or synced account. They are private to your account.</p>
      </section>

      <section id="report" className="panel monthly-report">
        <a className="tool-back" href="#home">← All tools</a>
        <div className="section-head">
          <div><p className="eyebrow">YOUR MONTH, IN REVIEW</p><h2>Monthly spiritual report</h2></div>
          <span className="report-spark">✦</span>
        </div>
        <label className="report-month-label">Choose a month
          <select value={selectedReportMonth} onChange={e=>setSelectedReportMonth(e.target.value)}>
            {reportMonthOptions.map(item=><option key={item.value} value={item.value}>{item.label}</option>)}
          </select>
        </label>
        <p className="report-month-title">{selectedReportLabel}</p>
        <div className="insights-grid report-grid">
          <article className="insight-card"><span>📖</span><strong>{monthEntries.length}</strong><small>Bible study sessions</small></article>
          <article className="insight-card"><span>🤝</span><strong>{monthMeetings.length}</strong><small>Meeting preparations</small></article>
          <article className="insight-card"><span>📅</span><strong>{monthActiveDays}</strong><small>Days with activity</small></article>
          <article className="insight-card"><span>💭</span><strong>{monthReflections}</strong><small>Entries with notes</small></article>
        </div>
        <div className="report-extra"><span>✍️</span><div><strong>{monthWordCount}</strong><small>Words recorded in your notes this month</small></div></div>
        <div className="insight-message"><strong>Your monthly reflection</strong><p>{monthlyInsight}</p></div>
        {monthLatest ? <div className="insight-latest"><small>LATEST ACTIVITY THIS MONTH</small><strong>{monthLatest.label}</strong><span>{monthLatest.kind} · {monthLatest.date}</span></div> : <p className="muted empty-small">No saved activity for this month yet. Your report will update automatically as you add entries.</p>}
        <p className="bible-footnote">This report uses the dates and notes in your saved study journal and meeting preparation records. It does not estimate chapters read or count activity that was not saved.</p>
      </section>

      <section id="calendar" className="panel activity-calendar">
        <a className="tool-back" href="#home">← All tools</a>
        <div className="calendar-heading">
          <div><p className="eyebrow">YOUR CONSISTENCY, IN COLOUR</p><h2>Activity calendar</h2><p className="muted">Every dot is a moment you made time for your faith.</p></div>
          <div className="calendar-nav"><button type="button" className="secondary" aria-label="Previous month" onClick={()=>setCalendarMonth(new Date(calendarYear,calendarMonthIndex-1,1))}>‹</button><button type="button" className="secondary" aria-label="Next month" onClick={()=>setCalendarMonth(new Date(calendarYear,calendarMonthIndex+1,1))}>›</button></div>
        </div>
        <div className="calendar-month">{monthLabel}</div>
        <div className="calendar-grid calendar-weekdays">{["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(day=><span key={day}>{day}</span>)}</div>
        <div className="calendar-grid">{calendarCells.map((day,index)=>{if(!day)return <span className="calendar-blank" key={"blank-"+index}/>;const key=calendarYear+"-"+String(calendarMonthIndex+1).padStart(2,"0")+"-"+String(day).padStart(2,"0");const active=activityDates.has(key);const selected=selectedCalendarDate===key;const today=key===new Date().toISOString().slice(0,10);return <button type="button" key={key} className={["calendar-day",active?"has-activity":"",selected?"selected":"",today?"today":""].filter(Boolean).join(" ")} onClick={()=>setSelectedCalendarDate(key)}>{day}{active&&<i/>}</button>})}</div>
        <div className="calendar-legend"><span><i/> Study or meeting activity</span><span>{activityDates.size} active dates overall</span></div>
        <div className="calendar-detail"><strong>{new Date(selectedCalendarDate+"T00:00:00").toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"})}</strong><p>{selectedDayEntries.length} study {selectedDayEntries.length===1?"session":"sessions"} · {selectedDayMeetings.length} meeting {selectedDayMeetings.length===1?"record":"records"}</p>{[...selectedDayEntries.map(item=>item.passage),...selectedDayMeetings.map(item=>item.title)].map((item,index)=><small key={index}>✦ {item}</small>)}{!selectedDayEntries.length&&!selectedDayMeetings.length&&<small>No saved activity for this date yet. Your next small step can start here.</small>}</div>
      </section>

      <section id="daily" className="panel daily-scripture">
        <a className="tool-back" href="#home">← All tools</a>
        <p className="eyebrow">A MOMENT IN THE WORD</p><h2>Today's scripture</h2>
        {(() => {
          const today = new Date().toISOString().slice(0, 10);
          const daily = DAILY_SCRIPTURES[Math.floor(new Date(today + "T00:00:00").getTime() / 86400000) % DAILY_SCRIPTURES.length];
          const slug = BIBLE_BOOKS.find(book => book[0] === daily.book)?.[1];
          return <><div className="daily-verse"><strong>{daily.ref}</strong><p>{daily.thought}</p><a href={`https://www.jw.org/en/library/bible/study-bible/books/${slug}/${daily.chapter}/`} target="_blank" rel="noreferrer">Read this chapter on JW.ORG ↗</a></div><form className="study-form" onSubmit={saveDailyReflection}><label>What does today's scripture teach you?<textarea rows={3} value={dailyReflection} onChange={e=>setDailyReflection(e.target.value)} placeholder="Write a thought or personal reflection..." /></label><button type="submit" disabled={saving || !dailyReflection.trim()}>Save today's reflection</button></form></>;
        })()}
      </section>

      <section id="plan" className="panel reading-plan">
        <a className="tool-back" href="#home">← All tools</a>
        <p className="eyebrow">BUILD A DAILY HABIT</p><h2>7-day Bible reading plan</h2>
        <p className="muted plan-intro">A gentle one-week starter plan. Open each reading, reflect on its focus, then mark the chapter as read.</p>
        <div className="plan-list">
          {STARTER_PLAN.map(item => {
            const bookName = item.book === "Psalm" ? "Psalms" : item.book;
            const key = bookName + " " + item.chapter;
            const slug = BIBLE_BOOKS.find(book => book[0] === bookName)?.[1];
            const done = readChapters.includes(key);
            return <article className={`plan-day ${done ? "completed" : ""}`} key={item.day}>
              <div className="plan-day-copy"><span>DAY {item.day}</span><strong>{bookName} {item.chapter}</strong><small>{item.focus}</small></div>
              <div className="plan-actions"><a href={`https://www.jw.org/en/library/bible/study-bible/books/${slug}/${item.chapter}/`} target="_blank" rel="noreferrer">Read ↗</a><button type="button" className={done ? "secondary" : ""} onClick={()=>setReadChapters(prev=>done?prev.filter(x=>x!==key):[...prev,key])}>{done ? "✓ Done" : "Mark read"}</button></div>
            </article>;
          })}
        </div>
        <p className="plan-count">{STARTER_PLAN.filter(item=>readChapters.includes((item.book==="Psalm"?"Psalms":item.book)+" "+item.chapter)).length} of 7 readings completed</p>
      </section>

      <section id="memory" className="panel memory-cards">
        <a className="tool-back" href="#home">← All tools</a>
        <p className="eyebrow">HIDE IT, RECALL IT, LEARN IT</p><h2>Scripture memory cards</h2>
        <p className="muted plan-intro">Try to answer from memory before revealing the back of each card.</p>
        {memoryCards.length ? <div className="memory-card">
          <span className="memory-reference">{memoryCards[activeMemoryCard % memoryCards.length].reference}</span>
          <p className="memory-question">{showMemoryAnswer ? "Remember this thought" : memoryCards[activeMemoryCard % memoryCards.length].question}</p>
          {showMemoryAnswer && <p className="memory-answer">{memoryCards[activeMemoryCard % memoryCards.length].answer}</p>}
          <div className="memory-actions"><button type="button" className="secondary" onClick={()=>setShowMemoryAnswer(v=>!v)}>{showMemoryAnswer ? "Hide answer" : "Reveal answer"}</button><button type="button" onClick={()=>{setActiveMemoryCard(v=>(v+1)%memoryCards.length);setShowMemoryAnswer(false);}}>Next card →</button></div>
          <small className="memory-counter">Card {(activeMemoryCard % memoryCards.length)+1} of {memoryCards.length}</small>
        </div> : <p className="muted">Add your first scripture memory card below.</p>}
        <form className="study-form add-memory-form" onSubmit={e=>{e.preventDefault();if(!newCardReference.trim()||!newCardQuestion.trim()||!newCardAnswer.trim())return;const next=[...memoryCards,{id:crypto.randomUUID(),reference:newCardReference.trim(),question:newCardQuestion.trim(),answer:newCardAnswer.trim()}];setMemoryCards(next);setActiveMemoryCard(next.length-1);setShowMemoryAnswer(false);setNewCardReference("");setNewCardQuestion("");setNewCardAnswer("");}}>
          <strong className="form-subtitle">Create your own card</strong>
          <label>Scripture reference<input value={newCardReference} onChange={e=>setNewCardReference(e.target.value)} placeholder="e.g. John 17:3" /></label>
          <label>Question / front of card<input value={newCardQuestion} onChange={e=>setNewCardQuestion(e.target.value)} placeholder="What does this scripture teach?" /></label>
          <label>Answer / back of card<textarea rows={2} value={newCardAnswer} onChange={e=>setNewCardAnswer(e.target.value)} placeholder="Write the answer in your own words..." /></label>
          <button type="submit" disabled={!newCardReference.trim()||!newCardQuestion.trim()||!newCardAnswer.trim()}>Add memory card</button>
        </form>
      </section>

      <section id="characters" className="panel character-explorer">
        <a className="tool-back" href="#home">← All tools</a>
        <p className="eyebrow">PEOPLE • FAITH • LESSONS</p>
        <h2>Bible character explorer</h2>
        <p className="muted plan-intro">Meet people from the Bible, explore key moments in their lives, and reflect on lessons you can apply today.</p>
        <label className="character-search">Find a Bible character
          <input value={characterSearch} onChange={e=>setCharacterSearch(e.target.value)} placeholder="Search names, e.g. Ruth or Daniel" />
        </label>
        <div className="character-list">
          {BIBLE_CHARACTERS.filter(person=>person.name.toLowerCase().includes(characterSearch.trim().toLowerCase())).map(person=><button type="button" className={selectedCharacter===person.name?"character-chip active":"character-chip"} key={person.name} onClick={()=>setSelectedCharacter(person.name)}>{person.name}</button>)}
        </div>
        {BIBLE_CHARACTERS.filter(person=>person.name===selectedCharacter && person.name.toLowerCase().includes(characterSearch.trim().toLowerCase())).map(person=><div className="character-detail" key={person.name}>
          <span className="character-role">{person.role}</span>
          <h3>{person.name}</h3>
          <p>{person.summary}</p>
          <strong>Lessons to reflect on</strong>
          <ul>{person.lessons.map(lesson=><li key={lesson}>{lesson}</li>)}</ul>
          <strong>Read these Bible accounts</strong>
          <div className="character-references">{person.refs.map(([reference,book,chapter])=>{const slug=BIBLE_BOOKS.find(item=>item[0]===book)?.[1];return <a key={reference} href={`https://www.jw.org/en/library/bible/study-bible/books/${slug}/${chapter}/`} target="_blank" rel="noreferrer">{reference} ↗</a>;})}</div>
        </div>)}
        {BIBLE_CHARACTERS.every(person=>!person.name.toLowerCase().includes(characterSearch.trim().toLowerCase()))&&<p className="muted">No character found. Try another name.</p>}
      </section>

      <section id="references" className="panel cross-reference-explorer">
        <a className="tool-back" href="#home">← All tools</a>
        <p className="eyebrow">LET SCRIPTURE EXPLAIN SCRIPTURE</p>
        <h2>Scripture cross-reference finder</h2>
        <p className="muted plan-intro">Explore connected Bible passages by theme. Read each passage in context and compare the ideas they share.</p>
        <label>Choose a theme
          <select value={selectedCrossReference} onChange={e=>setSelectedCrossReference(e.target.value)}>{SCRIPTURE_CROSS_REFERENCES.map(group=><option key={group.name} value={group.name}>{group.name}</option>)}</select>
        </label>
        <label>Filter references
          <input value={crossReferenceSearch} onChange={e=>setCrossReferenceSearch(e.target.value)} placeholder="Find a book or reference, e.g. Psalm" />
        </label>
        {SCRIPTURE_CROSS_REFERENCES.filter(group=>group.name===selectedCrossReference).map(group=><div className="cross-reference-results" key={group.name}>
          <p className="topic-intro">{group.intro}</p>
          <div className="cross-reference-list">{group.refs.filter(([reference,book])=>(reference+" "+book).toLowerCase().includes(crossReferenceSearch.trim().toLowerCase())).map(([reference,book,chapter])=>{const slug=BIBLE_BOOKS.find(item=>item[0]===book)?.[1];return <a className="topic-reference" key={reference} href={"https://www.jw.org/en/library/bible/study-bible/books/"+slug+"/"+chapter+"/"} target="_blank" rel="noreferrer"><span><strong>{reference}</strong><small>Open in the online Bible</small></span><b>↗</b></a>;})}</div>
          {group.refs.every(([reference,book])=>!(reference+" "+book).toLowerCase().includes(crossReferenceSearch.trim().toLowerCase()))&&<p className="muted">No matching reference in this theme. Try another book or clear the filter.</p>}
        </div>)}
        <p className="bible-footnote">These are suggested thematic connections, not a claim that every passage quotes another. Read the surrounding verses to understand each context.</p>
      </section>

      <section id="topics" className="panel topic-explorer">
        <a className="tool-back" href="#home">← All tools</a>
        <p className="eyebrow">FIND SCRIPTURES BY SUBJECT</p>
        <h2>Bible topic explorer</h2>
        <p className="muted plan-intro">Choose a subject to find helpful Bible passages. Open each reference in the online Bible and read the surrounding verses for context.</p>
        <label className="topic-select-label">Choose a topic
          <select value={selectedTopic} onChange={e=>setSelectedTopic(e.target.value)}>{BIBLE_TOPICS.map(topic=><option key={topic.name} value={topic.name}>{topic.name}</option>)}</select>
        </label>
        {BIBLE_TOPICS.filter(topic=>topic.name===selectedTopic).map(topic=><div className="topic-results" key={topic.name}>
          <p className="topic-intro">{topic.intro}</p>
          {topic.refs.map(([reference,book,chapter])=>{const slug=BIBLE_BOOKS.find(item=>item[0]===book)?.[1];return <a className="topic-reference" key={reference} href={`https://www.jw.org/en/library/bible/study-bible/books/${slug}/${chapter}/`} target="_blank" rel="noreferrer"><span><strong>{reference}</strong><small>Read in the online Bible</small></span><b>↗</b></a>;})}
        </div>)}
      </section>

      <section id="assistant" className="panel study-assistant">
        <a className="tool-back" href="#home">← All tools</a>
        <p className="eyebrow">THINK DEEPLY • APPLY PERSONALLY</p>
        <h2>Bible study assistant</h2>
        <p className="muted plan-intro">A guided study companion to help you think through a passage, prepare thoughtful answers, and find practical lessons. It uses study prompts, not AI-generated Bible explanations.</p>
        <form className="study-form" onSubmit={e=>{e.preventDefault();if(assistantPassage.trim())setAssistantReady(true);}}>
          <label>Bible passage<input value={assistantPassage} onChange={e=>{setAssistantPassage(e.target.value);setAssistantReady(false);}} placeholder="e.g. Psalm 37:1-11" required /></label>
          <label>What would you like to focus on?
            <select value={assistantFocus} onChange={e=>{setAssistantFocus(e.target.value);setAssistantReady(false);}}>
              <option>Understand the passage</option>
              <option>Find practical lessons</option>
              <option>Learn about Jehovah</option>
              <option>Prepare a meeting comment</option>
              <option>Find encouragement</option>
            </select>
          </label>
          <button type="submit">Build my study guide</button>
        </form>
        {assistantReady&&<div className="assistant-guide">
          <div className="assistant-guide-head"><span>YOUR STUDY GUIDE</span><strong>{assistantPassage.trim()}</strong></div>
          <ol>
            {(assistantFocus==="Understand the passage"?["What is happening in this passage? Notice who is speaking, who is involved, and the surrounding context.","Which words or ideas are repeated or especially important?","How does this passage fit with the verses before and after it?","What question would you like to research further?"]:assistantFocus==="Find practical lessons"?["What principle or lesson can you identify?","How could this lesson affect a decision you make?","How could you apply it at home, at work, or in the congregation?","What is one specific action you can take this week?"]:assistantFocus==="Learn about Jehovah"?["What does this passage reveal about Jehovah's qualities, feelings, or ways?","What does his response or action teach you about him?","How can this knowledge strengthen your trust in him?","How could you imitate the quality you noticed?"]:assistantFocus==="Prepare a meeting comment"?["What is the main point of the passage?","How would you explain that point briefly in your own words?","What practical example or application could make your comment helpful?","Can you express your comment clearly in 20 to 30 seconds?"]:["What comforting thought can you draw from this passage?","What does it show about the support Jehovah gives?","How could this verse encourage someone facing a difficult situation?","What thought would you like to remember today?"]).map((q,i)=><li key={i}>{q}</li>)}
          </ol>
          <label>Your thoughts and answers<textarea id="assistant-notes" rows={5} placeholder="Write your answers here. Be specific and use your own words." /></label>
          <button type="button" onClick={async()=>{const notesText=document.getElementById("assistant-notes")?.value||"";const fullNotes="Guided Bible study • "+assistantFocus+"\n\n"+notesText;const entry={id:crypto.randomUUID(),passage:assistantPassage.trim(),date:new Date().toISOString().slice(0,10),notes:fullNotes};const next=[entry,...entries];saveLocal(next);if(session&&supabase){setSaving(true);const {error}=await supabase.from("study_entries").insert({id:entry.id,user_id:session.user.id,passage:entry.passage,study_date:entry.date,notes:entry.notes});setAuthMessage(error?"Saved on this device, but cloud sync failed: "+error.message:"Study guide saved and synced.");setSaving(false);}else setAuthMessage("Study guide saved in your study history on this device.");}}>Save to my study journal</button>
        </div>}
        <p className="bible-footnote">Tip: Read the cited verses in your Bible, compare the context, and write answers in your own words.</p>
      </section>

      <section id="quiz" className="panel bible-quiz">
        <a className="tool-back" href="#home">← All tools</a>
        <p className="eyebrow">TEST WHAT YOU HAVE LEARNED</p><h2>Bible quiz challenge</h2>
        <p className="muted plan-intro">A little challenge to strengthen your Bible knowledge. Choose a level and answer five questions.</p>
        <div className="quiz-levels">{["Beginner","Intermediate","Advanced"].map(level=><button type="button" key={level} className={quizLevel===level?"":"secondary"} onClick={()=>{setQuizLevel(level);setQuizIndex(0);setQuizChoice(null);setQuizScore(0);setQuizFinished(false);}}>{level}</button>)}</div>
        <div className="quiz-best">Personal best: {quizBest[quizLevel]||0}/5</div>
        {quizFinished ? <div className="quiz-result"><span className="quiz-trophy">🏆</span><strong>{quizScore} out of 5</strong><p>{quizScore===5?"Excellent work! You got every answer right.":quizScore>=3?"Good effort! Keep learning and growing.":"Keep going. Every question is a chance to learn."}</p><button type="button" onClick={()=>{setQuizIndex(0);setQuizChoice(null);setQuizScore(0);setQuizFinished(false);}}>Try again</button></div> : (()=>{const questions=QUIZ_QUESTIONS.filter(item=>item.level===quizLevel);const q=questions[quizIndex];return <div className="quiz-question">
          <div className="quiz-progress"><span>QUESTION {quizIndex+1} OF 5</span><span>Score: {quizScore}</span></div>
          <div className="quiz-track"><i style={{width:((quizIndex+1)/5*100)+"%"}}/></div>
          <h3>{q.q}</h3>
          <div className="quiz-options">{q.a.map((option,index)=><button type="button" key={option} disabled={quizChoice!==null} className={quizChoice===null?"quiz-option":index===q.correct?"quiz-option correct":quizChoice===index?"quiz-option incorrect":"quiz-option"} onClick={()=>{setQuizChoice(index);if(index===q.correct)setQuizScore(v=>v+1);}}><span>{String.fromCharCode(65+index)}</span>{option}{quizChoice!==null&&index===q.correct?<b>✓</b>:null}</button>)}</div>
          {quizChoice!==null&&<div className="quiz-feedback"><strong>{quizChoice===q.correct?"Correct!":"Not quite. Keep learning!"}</strong><p>{q.why}</p><button type="button" onClick={()=>{if(quizIndex===4){const finalScore=quizScore;setQuizFinished(true);setQuizBest(prev=>{const next={...prev,[quizLevel]:Math.max(prev[quizLevel]||0,finalScore)};appStorageSet("bible-quiz-best",JSON.stringify(next));return next;});}else{setQuizIndex(v=>v+1);setQuizChoice(null);}}}>{quizIndex===4?"See my result":"Next question →"}</button></div>}
        </div>})()}
      </section>

      <section id="goals" className="panel spiritual-goals">
        <a className="tool-back" href="#home">← All tools</a>
        <p className="eyebrow">SMALL STEPS, MEANINGFUL GROWTH</p><h2>My spiritual goals</h2>
        <p className="muted plan-intro">Choose a realistic goal, then mark it complete when you reach it.</p>
        <form className="goal-entry" onSubmit={e=>{e.preventDefault();if(!newGoal.trim())return;setSpiritualGoals(prev=>[{id:crypto.randomUUID(),title:newGoal.trim(),done:false},...prev]);setNewGoal("");}}>
          <input aria-label="New spiritual goal" value={newGoal} onChange={e=>setNewGoal(e.target.value)} placeholder="e.g. Read one Bible chapter each day" />
          <button type="submit" disabled={!newGoal.trim()}>Add goal</button>
        </form>
        {spiritualGoals.length ? <div className="goal-list">{spiritualGoals.map(goal=><article className={`goal-item ${goal.done?"goal-done":""}`} key={goal.id}><label className="goal-check"><input type="checkbox" checked={goal.done} onChange={e=>setSpiritualGoals(prev=>prev.map(item=>item.id===goal.id?{...item,done:e.target.checked}:item))}/><span>{goal.title}</span></label><button type="button" className="delete" onClick={()=>setSpiritualGoals(prev=>prev.filter(item=>item.id!==goal.id))}>Remove</button></article>)}</div> : <p className="muted empty-small">Your goals will appear here. Start with one small, achievable step.</p>}
        {spiritualGoals.length>0&&<p className="plan-count">{spiritualGoals.filter(goal=>goal.done).length} of {spiritualGoals.length} goals completed</p>}
        <p className="bible-footnote">Your goals and memory cards are backed up when you sign in and cloud sync is active.</p>
      </section>

      <section id="library" className="panel bible-library">
        <a className="tool-back" href="#home">← All tools</a>
        <p className="eyebrow">NEW WORLD TRANSLATION</p><h2>Bible library</h2>
        <p className="muted bible-intro">Browse all 66 books and chapters. The Bible text opens on the official JW.ORG online Bible.</p>
        <div className="bible-picker">
          <label>Bible book<select value={selectedBook} onChange={e=>{setSelectedBook(e.target.value);setSelectedChapter("1");}}>
            <optgroup label="Hebrew-Aramaic Scriptures">{BIBLE_BOOKS.slice(0,39).map(b=><option key={b[0]} value={b[0]}>{b[0]}</option>)}</optgroup>
            <optgroup label="Christian Greek Scriptures">{BIBLE_BOOKS.slice(39).map(b=><option key={b[0]} value={b[0]}>{b[0]}</option>)}</optgroup>
          </select></label>
          <label>Chapter<select value={selectedChapter} onChange={e=>setSelectedChapter(e.target.value)}>{Array.from({length:BIBLE_BOOKS.find(b=>b[0]===selectedBook)[2]},(_,i)=>i+1).map(n=><option key={n} value={n}>{n}</option>)}</select></label>
        </div>
        <a className="bible-open" href={`https://www.jw.org/en/library/bible/study-bible/books/${BIBLE_BOOKS.find(b=>b[0]===selectedBook)[1]}/${selectedChapter}/`} target="_blank" rel="noreferrer">Read {selectedBook} {selectedChapter} on JW.ORG ↗</a>
        <div className="reading-progress"><div><strong>Reading progress</strong><span>{readChapters.length} chapters marked read</span></div><button type="button" className="secondary" onClick={()=>{const key=selectedBook+" "+selectedChapter;const next=readChapters.includes(key)?readChapters.filter(x=>x!==key):[...readChapters,key];setReadChapters(next);appStorageSet("bible-read-chapters",JSON.stringify(next));}}>{readChapters.includes(selectedBook+" "+selectedChapter)?"✓ Read":"Mark chapter read"}</button></div>
      </section>
      <section className="panel">
        <p className="eyebrow">SAVE A SCRIPTURE</p><h2>My bookmarks</h2>
        <form className="study-form" onSubmit={e=>{e.preventDefault();const item={id:crypto.randomUUID(),reference:selectedBook+" "+selectedChapter,note:bookmarkNote.trim()};const next=[item,...bookmarks];setBookmarks(next);appStorageSet("bible-bookmarks",JSON.stringify(next));setBookmarkNote("");}}>
          <p className="muted">Save the selected chapter with a personal reminder.</p>
          <label>Bookmark note<input value={bookmarkNote} onChange={e=>setBookmarkNote(e.target.value)} placeholder="Why is this scripture important to you?" /></label>
          <button type="submit">Bookmark {selectedBook} {selectedChapter}</button>
        </form>
        {bookmarks.length? <div className="saved-list">{bookmarks.map(item=><article className="saved-item" key={item.id}><div><strong>{item.reference}</strong>{item.note&&<p>{item.note}</p>}</div><button className="delete" onClick={()=>{const next=bookmarks.filter(x=>x.id!==item.id);setBookmarks(next);appStorageSet("bible-bookmarks",JSON.stringify(next));}}>Remove</button></article>)}</div>:<p className="muted empty-small">Your saved scriptures will appear here.</p>}
        <p className="bible-footnote">Bookmarks are currently saved on this device.</p>
      </section>
      <section className="panel">
        <p className="eyebrow">MEETING PREPARATION</p><h2>Watchtower & meeting notes</h2>
        <form className="study-form" onSubmit={e=>{e.preventDefault();if(!meetingTitle.trim())return;const item={id:crypto.randomUUID(),date:meetingDate,title:meetingTitle.trim(),scripture:meetingScripture.trim(),notes:meetingNotes.trim()};const next=[item,...meetingRecords];setMeetingRecords(next);appStorageSet("bible-meeting-prep",JSON.stringify(next));setMeetingTitle("");setMeetingScripture("");setMeetingNotes("");}}>
          <label>Meeting / study date<input type="date" value={meetingDate} onChange={e=>setMeetingDate(e.target.value)} required /></label>
          <label>Study article or meeting topic<input value={meetingTitle} onChange={e=>setMeetingTitle(e.target.value)} placeholder="e.g. Watchtower Study, paragraph 5" required /></label>
          <label>Key scripture<input value={meetingScripture} onChange={e=>setMeetingScripture(e.target.value)} placeholder="e.g. Psalm 37:10, 11" /></label>
          <label>My answer and notes<textarea rows={4} value={meetingNotes} onChange={e=>setMeetingNotes(e.target.value)} placeholder="Write your answer, lesson, or comment..." /></label>
          <button type="submit">Save meeting preparation</button>
        </form>
        {meetingRecords.length>0&&<div className="saved-list">{meetingRecords.map(item=><article className="saved-item" key={item.id}><div><small>{item.date}</small><strong>{item.title}</strong>{item.scripture&&<p>{item.scripture}</p>}{item.notes&&<p>{item.notes}</p>}</div><button className="delete" onClick={()=>{const next=meetingRecords.filter(x=>x.id!==item.id);setMeetingRecords(next);appStorageSet("bible-meeting-prep",JSON.stringify(next));}}>Remove</button></article>)}</div>}
        <p className="bible-footnote">Meeting preparation notes are currently saved on this device.</p>
      </section>

      <section className="panel">
        <p className="eyebrow">STUDY JOURNAL</p>
        <h2>Add a study session</h2>
        <form onSubmit={addEntry} className="study-form">
          <label>Bible passage<input value={passage} onChange={(e) => setPassage(e.target.value)} placeholder="e.g. Psalm 23:1-6" required /></label>
          <label>Study date<input type="date" value={date} onChange={(e) => setDate(e.target.value)} required /></label>
          <label>What did you learn?<textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Write your thoughts, lessons, and points to remember..." rows={4} /></label>
          <label>Question to research (optional)<input value={journalQuestion} onChange={e=>setJournalQuestion(e.target.value)} placeholder="What would you like to understand better?" /></label>
          <label>How can you apply it? (optional)<textarea rows={3} value={journalApplication} onChange={e=>setJournalApplication(e.target.value)} placeholder="How can this lesson affect your choices or actions?" /></label>
          <button type="submit" disabled={saving}>{saving ? "Syncing…" : "Save study session"}</button>
        </form>
      </section>

      <section id="history" className="journal">
        <a className="tool-back" href="#home">← All tools</a>
        <div className="section-head"><div><p className="eyebrow">YOUR RECORD</p><h2>Study history</h2></div><span className="count">{entries.length} {entries.length === 1 ? "session" : "sessions"}</span></div>
        {entries.length === 0 ? <div className="empty"><span>📖</span><h3>Your journey starts here</h3><p>Your saved study sessions will appear here.</p></div> : (
          <div className="entries">{entries.map(entry => <article className="entry" key={entry.id}><div className="entry-top"><div><p className="entry-date">{entry.date}</p><h3>{entry.passage}</h3></div><button className="delete" onClick={() => deleteEntry(entry.id)} aria-label="Delete entry">Delete</button></div>{entry.notes && <p className="entry-notes">{entry.notes}</p>}</article>)}</div>
        )}
      </section>
      <footer>One day at a time. One lesson at a time. <span>✦</span></footer>
          <nav className="mobile-tabbar" aria-label="Quick navigation">
        <a href="#home"><span>⌂</span><small>Home</small></a>
        <a href="#library"><span>▤</span><small>Bible</small></a>
        <a href="#daily"><span>☀</span><small>Daily</small></a>
        <a href="#assistant"><span>✧</span><small>Study</small></a>
        <a href="#history"><span>▣</span><small>My study</small></a>
      </nav>
</main>
  );
}