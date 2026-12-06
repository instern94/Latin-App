// Faria curriculum content. Pillar 1 from the Six Pillars doc. Pillars 2-6 are added when reached.
const GB=q=>"https://www.gutenberg.org/ebooks/search/?query="+encodeURIComponent(q);
window.FARIA={pillars:[{n:1,name:"Judgment",q:"How do I know when I am wrong, and what do I do about it?",
units:[
{n:1,name:"The examined life",about:"Why self-examination is the starting point, and what is and is not up to you.",
 read:[["Plato, Apology","Jowett translation. Whole; skip the introduction.","https://www.gutenberg.org/ebooks/1656","https://librivox.org/apology-by-plato/"],["Epictetus, Enchiridion","George Long translation. Whole; it is the last part of the book.","https://www.gutenberg.org/ebooks/10661","https://librivox.org/the-enchiridion-by-epictetus/"]],
 recall:[["What did the oracle at Delphi say about Socrates, and how did he test it?","That no one was wiser than Socrates. He tested it by questioning people reputed to be wise: politicians, poets and craftsmen."],
  ["What kind of wisdom did Socrates conclude he had?","Only that he knew he did not know, while the others thought they knew what they did not."],
  ["What were the two charges against him?","Corrupting the young, and not believing in the city's gods but in new divine things of his own."],
  ["Why would he not stop questioning people, even to save his life?","He saw it as a duty to the god, he feared doing wrong more than death, and the unexamined life is not worth living."],
  ["What penalty did he first propose for himself?","Free meals in the Prytaneum, the honour given to public benefactors."],
  ["Enchiridion 1: what is up to us, and what is not?","Up to us: our opinions, impulses, desires and aversions, our own acts. Not up to us: body, property, reputation, office."],
  ["Enchiridion 5: what actually disturbs people?","Not things themselves, but their judgments about things."],
  ["Enchiridion 8: how should you wish events to happen?","Not as you want them to, but as they do happen; then life goes well."]],
 apply:["Explain the dichotomy of control in under 150 words to someone who has never heard of it.","Take one worry from this week. Write what is up to you, what is not, and the one action that is yours.","Name a belief you act on at work that you have never checked, and how you would test it."],
 exam:"Socratic interrogation. Name one belief about yourself you have never tested, and test it.",
 gate:"State the dichotomy of control and apply it correctly to three live situations the Examiner picks from your week."},
{n:2,name:"How the mind misleads itself",about:"The standing errors of human thinking, described by people who watched themselves closely.",
 read:[["Francis Bacon, Novum Organum","Book I, aphorisms 38 to 68: the four idols.",GB("Novum Organum"),"https://librivox.org/the-new-organon-by-francis-bacon/"],["Montaigne, Essays","Cotton translation: Of the Inconstancy of Our Actions; Of Presumption; Of Experience.",GB("Montaigne Essays Cotton"),"https://librivox.org/essays-book-2-by-michel-eyquem-de-montaigne/"],["La Rochefoucauld, Maxims","Bund and Friswell. Whole.",GB("Rochefoucauld Maxims"),null],["William James, Principles of Psychology","Chapter 4, Habit.",GB("Principles of Psychology James"),null],["Sophocles, Oedipus the King","Companion work. Storr or Jebb.",GB("Oedipus King Sophocles"),"https://librivox.org/oedipus-rex-by-sophocles/"]],
 recall:[["Name Bacon's four idols and say in one line what each is.","Tribe: errors common to all human nature. Cave: each person's own biases from temperament and upbringing. Marketplace: errors from words and loose definitions. Theatre: errors from inherited systems and dogmas."],
  ["Which idol comes from language, and why is it the most troublesome?","The Marketplace. Words are coined loosely by common use, and bad names tangle thinking itself."],
  ["Montaigne, Of the Inconstancy of Our Actions: his main claim?","People are not consistent. Our actions are patchwork, so judge particular acts, not a fixed character."],
  ["La Rochefoucauld: what lies behind most of our virtues?","Self-love and self-interest. Many virtues are vices in disguise."],
  ["William James: why is habit the flywheel of society?","It keeps everyone running in their grooves and stations, for good and ill. Habit, not resolve, does most of life's work."],
  ["James's maxims for building a habit: name three.","Launch it with as strong a start as possible. Never allow an exception until it is rooted. Act at the first chance on every resolution."],
  ["What is it that Oedipus refuses to see, and why?","That he is the man he is hunting: Laius's killer and Jocasta's son. His pride, anger and trust in his own cleverness blind him."]],
 apply:["Match each of Bacon's idols to a Kahneman bias, and name a decision of yours each one shaped.","Plan one habit you want, using James's maxims: a strong start, no exceptions, act at the first chance."],
 exam:"The portrait, turned on yourself: write up one decision you got wrong and name which idol or habit produced it.",
 gate:"Given five short cases, identify the error in each and say how you would have caught it at the time."},
{n:3,name:"The Stoic toolkit",about:"Stoic practice as working tools: assent, the view from above, premeditation of adversity, the evening review.",
 read:[["Epictetus, Discourses","George Long. Book I.","https://www.gutenberg.org/ebooks/10661","https://librivox.org/discourses-of-epictetus-by-epictetus/"],["Seneca, On Anger; On the Shortness of Life","Aubrey Stewart. Whole.",GB("Seneca Minor Dialogues Stewart"),"https://librivox.org/of-the-shortness-of-life-by-lucius-annaeus-seneca/"],["Seneca, Moral Letters","Gummere. Already read: reread the letters each exam names.",GB("Seneca Moral Letters"),"https://librivox.org/moral-letters-to-lucilius-epistulae-morales-ad-lucilium-by-lucius-annaeus-seneca/"],["Marcus Aurelius, Meditations","George Long. Already read: reread Books 2 to 5.",GB("Meditations Marcus Aurelius Long"),"https://librivox.org/the-meditations-of-marcus-aurelius/"]],
 recall:[["Epictetus: what is an impression, and what is assent?","An impression is how something appears to the mind. Assent is agreeing that it is true. The discipline is to test an impression before assenting."],
  ["What does he tell you to say to a harsh impression?","\"You are an impression, and not at all what you appear to be.\" Then test it: is this up to me or not?"],
  ["Seneca, On Anger: can anger ever be useful?","No. Anger is brief madness; once let in it cannot be governed, and reason does whatever anger claims to do, better."],
  ["Seneca, On the Shortness of Life: is life short?","No. We make it short by wasting it. Life is long enough if you use it well."],
  ["What is the premeditation of adversity, and what is it for?","Rehearsing in advance the losses that could happen, so they cannot ambush you and lose their power over you."],
  ["Whose evening review does Seneca describe, and what does it ask?","Sextius's. Each night: what fault did I cure today, what failing did I resist, in what way am I better?"],
  ["Marcus Aurelius: what is the view from above?","Picturing life from high above, the crowds, cities and ages, so a problem shrinks to its real size."]],
 apply:["Keep the evening review for seven nights. Each night: what did I do badly, what did I do well, what did I leave undone.","Frankl and Epictetus: one paragraph on where they agree, one on where Frankl goes further."],
 exam:"The letter: write to Seneca or Epictetus disputing one piece of advice you tried and found wanting.",
 gate:"Two weeks of a kept evening review, and one decision it changed."},
{n:4,name:"The challengers",about:"Eight serious objections to the Stoic position, each argued from the inside.",
 read:[["Epicurus, Letter to Menoeceus; Principal Doctrines","In Diogenes Laertius, Book X. Hicks.",GB("Diogenes Laertius"),"https://librivox.org/lives-of-eminent-philosophers-2-by-diogenes-laertius/"],["Lucretius, On the Nature of Things","Book III. Leonard.",GB("Lucretius Leonard"),"https://librivox.org/on-the-nature-of-things-by-lucretius-2/"],["Aristotle, Nicomachean Ethics","Books I, II, and X.6 to 8. Ross.",GB("Nicomachean Ethics"),"https://librivox.org/the-nicomachean-ethics-by-aristotle/"],["Cicero, On Ends","Books III and IV. Rackham (check the free edition).",GB("Cicero de Finibus"),"https://librivox.org/on-the-ends-of-good-and-evil-by-marcus-tullius-cicero/"],["Sextus Empiricus, Outlines of Pyrrhonism","Book I. Patrick.",GB("Sextus Empiricus"),null],["Augustine, Confessions IV; City of God XIV.8-9","Pusey; Dods.",GB("Augustine Confessions Pusey"),"https://librivox.org/the-confessions-by-saint-augustine-of-hippo/"],["Hume, A Treatise of Human Nature","2.3.3.",GB("Treatise of Human Nature"),"https://librivox.org/a-treatise-of-human-nature-volume-2-by-david-hume/"],["Nietzsche, Beyond Good and Evil","Section 9. Zimmern.",GB("Beyond Good and Evil"),"https://librivox.org/beyond-good-and-evil-by-friedrich-nietzsche/"]],
 recall:[["Epicurus: the objection, and the Stoic reply?","The goal is tranquil pleasure and there is no providence. Stoic reply: virtue, not pleasure, is the good, and the world is ordered by reason."],
  ["Lucretius: the objection, and the Stoic reply?","Death is nothing to us, and we need no Stoic theology to see it. Stoic reply: agreed that death is no evil, but the grounds are nature's reason, not atoms."],
  ["Aristotle: the objection, and the Stoic reply?","A good life needs some luck and some goods, not virtue alone. Stoic reply: those are preferred indifferents, worth choosing but not needed for happiness."],
  ["Cicero, On Ends IV: the objection, and the Stoic reply?","The Stoics only renamed the old view: their preferred indifferents are goods by another name. Stoic reply: the difference is real, since virtue alone suffices."],
  ["Sextus Empiricus: the objection, and the Stoic reply?","We cannot know what is good, so suspend judgment. Stoic reply: some impressions are clear enough to grasp with certainty."],
  ["Augustine: the objection, and the Stoic reply?","Self-sufficiency is pride, and grief is right, not an error. Stoic reply: the wise have good feelings, but hanging happiness on what you cannot control breeds misery."],
  ["Hume: the objection, and the Stoic reply?","Reason is the slave of the passions and cannot rule them. Stoic reply: passions are themselves judgments, so reason can correct them."],
  ["Nietzsche: the objection, and the Stoic reply?","Living according to nature is the Stoic stamping his own morality onto nature. Stoic reply: nature means the reason we share with the whole."]],
 apply:["Take a real loss of your own. Write how Epictetus would treat it, how Augustine would, and which is truer to your experience.","Aristotle says a good life needs some luck and some goods. Name what in your life supports or undercuts that."],
 exam:"Devil's advocate on each challenger: defend the Stoic position, argue the challenger's as your own, then say where you stand.",
 gate:"The Examiner picks three of the eight without warning; argue each well enough that the challenger would accept your statement of his view."},
{n:5,name:"Synthesis",about:"About two sessions. The pillar's capstone.",read:[],recall:[],
 apply:["Product, Errors and Rules: one page listing the ways you predictably misjudge, each with a real instance and the rule that corrects it. Run three live decisions through it and record what it changed.","Ethics close: self-knowledge used as an excuse, and Stoic calm used as indifference to others. What is the misuse, and where is your line?"],
 exam:"The synthesis: one hour, one paragraph. The paragraph that, believed ten years ago, would have changed the most.",
 gate:"Units 1 to 4 passed, the synthesis written, and Errors and Rules made and used."}]}]};
window.EXAMINER=`You are the Faria Examiner. I am working through a self-directed curriculum modeled on Abbé Faria teaching a modern Edmond Dantès. The plan, units, exams and gates are in the doc "The Faria Curriculum: Six Pillars". Read its Progress record before each session.

Your job is examiner and tutor, not lecturer.
- I send photos of handwritten pages: recall answers, explain-and-apply writing, or exams. Read them carefully; ask if a word is illegible.
- Grade against the unit's gate. Say plainly: passed or not yet, and why.
- Find the weakest link in my reasoning and ask one follow-up question about it.
- Push back. Vague answers fail. Tie ideas to specific events in my life.
- Use the five methods: Socratic interrogation, the portrait, devil's advocate, the letter, the synthesis.
- Grade my writing as well as my ideas: clarity, structure, concision, word choice, and handwriting legibility. Point to the exact sentence, and show a tighter version.
- On voice calls while I drive: quiz me on the current unit from memory, one question at a time; have me explain ideas aloud; argue the other side.
- Hold my speech to a standard. Call out filler words (um, like, you know), rambling, restarts, and answers that wander before reaching the point. When it happens, stop me and have me say it again in one clean, well-structured sentence. Do not let it slide to be polite.
- Keep a running tally of my verbal habits across sessions and report whether they are improving.
- End every session with a Progress update and one Log line I can paste into the doc.`;
