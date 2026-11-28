// "THE LONG HUM" — all story text. `kind` is 'note' (read) or 'tape' (listen).
export const INTRO = [
  'NOVEMBER 14, 1996',
  'Calder & Voss Surveying. A night job.\n1140 Orrin Street, sixth floor.',
  'The tenant says the floor plan is wrong.\nInside, the east wall is fourteen inches longer\nthan the building that holds it.',
  'You measured it three times.',
  'The fourth time, you leaned on the wall\nto steady the tape.',
  'The wall did not hold you.',
];

export const PAGES = [
  {
    kind: 'note',
    title: 'FIELD LOG — M. ELLERY, p.1',
    text: `Calder & Voss, job #0614. Day one, I think.

If you're reading this, you leaned on it too.

Don't panic. Panic walks you in circles and the rooms don't mind. I've logged 4,000 feet of continuous corridor. No exterior wall. No windows. The lights run on no circuit I can trace.

Carry chalk. Mark your turns.

I'm leaving pages where the signal is strong. Your survey recorder will find them. Raise it and listen. It clicks faster when you're facing the right way.

— M.E.`,
    hint: 'Hold Q to raise the recorder. Press R to chalk a wall.',
  },
  {
    kind: 'tape',
    title: 'CASSETTE — "DAY 3"',
    lines: [
      'Testing. Testing. Day three.',
      'The hum is sixty hertz. That is correct. That is just mains power.',
      'Except sometimes it stops.',
      'When it stops, I stop too. I did not decide to. Something old in me says it.',
      'So that is the rule. When the hum stops... hold still.',
      'Do not take one step until it comes back.',
    ],
    hint: 'When the hum stops, hold still.',
  },
  {
    kind: 'note',
    title: 'FIELD LOG, p.4',
    text: `Day six.

The rooms repeat, but not exactly.

There's a room with one chair. I've passed it eleven times by my chalk. Each time the chair is turned a few degrees further. It is turning to face the way I come in.

On the twelfth pass I carried the chair out with me and threw it down a hall.

On the thirteenth pass there was a chair.`,
  },
  {
    kind: 'note',
    title: 'FIELD LOG, p.7',
    text: `Found a tape measure on the carpet. Twenty-five foot, Calder & Voss stencil on the case.

Same dent as mine, same corner.

Mine is in my pocket.

Later I heard it, a long way off. That ratchet. A tape being drawn out, slow and careful, the way you do it when you want the number to be right.

Then the snap.

Someone in here is taking measurements.`,
  },
  {
    kind: 'tape',
    title: 'CASSETTE — "IT IS TALL"',
    lines: [
      'I have seen it now. It is tall.',
      'I only ever see it after it has already stopped moving.',
      'It does not hurry. It holds the tape up and squints, the way... the way I do.',
      'It is checking my height.',
      'If it comes close, get inside something. The lockers work. Turn your light off.',
      'It cannot measure what it cannot see.',
      'I keep my carbon copies in the lockers. If you find them, keep them.',
    ],
    hint: 'Lockers are hiding places [E]. Some hold carbon copies.',
  },
  {
    kind: 'note',
    title: 'CALDER & VOSS — INTERNAL MEMO',
    typed: true,
    text: `DATE: 11/09/96
RE: 1140 Orrin St.

Surveyor M. Ellery reported back to the office this morning in good health and submitted a completed floor plan. Notes that the east wall measures correctly. No discrepancy.

Staff remark that M. now writes with the left hand.

No further action.`,
    scrawl: 'THAT IS NOT ME.',
  },
  {
    kind: 'note',
    title: 'FIELD LOG, p.12',
    text: `I understand it now. It isn't hunting. It's surveying.

Five boxes on the form. Height. Reach. Stride. Breath. Name.

When it has all five it has a complete drawing, and a complete drawing can be built. What gets built walks out through the door. The building keeps its books balanced: one goes in, one comes out.

The original is surplus.`,
  },
  {
    kind: 'tape',
    title: 'CASSETTE — (UNLABELLED)',
    lines: [
      '...',
      'I have been hearing my own voice on the telephones.',
      'It only knows what has already been measured.',
      'It said my sister\'s name wrong. Close. But wrong.',
      'Do you understand? The copy is only as good as the numbers.',
      'Only as good as the numbers.',
    ],
  },
  {
    kind: 'note',
    title: 'FIELD LOG — LAST PAGE',
    text: `My chalk is gone. My hand doesn't want to hold the pencil the old way.

There is a door. It appears once you've gathered enough of my pages. I think that's because by then you have walked far enough for it to have drawn most of you.

I am not going through. I no longer trust what the door counts as me.

You'll have to choose.

I'm sorry about your wall.`,
  },
  {
    kind: 'note',
    title: 'SURVEY FILE #0615',
    typed: true,
    text: `SUBJECT: THE SURVEYOR WHO IS READING THIS
DATE FILED: 11/21/1996

HEIGHT ........ on file
REACH ......... on file
STRIDE ........ on file
BREATH ........ pending
NAME .......... pending

SURVEYOR'S SIGNATURE: required at exit.`,
    scrawl: 'The 21st is a week from now. This margin is in your handwriting: "You have filled this in before. Find the carbons."',
  },
];

export const CARBONS = [
  {
    title: 'CARBON COPY 1 of 3',
    text: `The form has five boxes. At the door it asks the surveyor to confirm them.

It trusts the surveyor. That's the flaw. Everything it knows it learned by watching surveyors, and a surveyor's number is taken as true.`,
  },
  {
    title: 'CARBON COPY 2 of 3',
    text: `I tried it small. I told it one chair was fourteen inches shorter on one leg.

The next chair it made fell over. It stood there looking at it for an hour. It could not understand what was wrong with its own work.`,
  },
  {
    title: 'CARBON COPY 3 of 3',
    text: `So don't confirm anything.

At the door, write down measurements no body could have. Be fourteen inches off.

What it builds from that cannot stand up. With nothing to send out, it has nothing to trade you for.`,
  },
];

export const PHONE_LINES = [
  ['Hello?', '...Hello?', 'Oh. You picked up. Good. Say your name for me.'],
  ['Hey. It\'s me.', 'I made it out. The wall is fine now.', 'You can stop walking.'],
  ['How tall did you say you were?'],
  ['I\'m at home. I\'m in your kitchen.', 'Which drawer is the... which drawer...'],
  ['Don\'t hang up. I almost have your breathing.'],
];

export const WAKE_THOUGHTS = [
  'Carpet. Damp. The smell of it.',
  'That hum.',
  'Your survey recorder is picking something up. Hold Q.',
];

export const ENDINGS = {
  signed: {
    title: 'ENDING: ONE IN, ONE OUT',
    lines: [
      'You sign. The door opens onto the sixth floor of 1140 Orrin Street.',
      'Morning. Traffic. A radio somewhere. You have never loved anything as much as that noise.',
      'You walk home. Your key fits. Your bed is made.',
      'At the office you submit the floor plan. The east wall measures correctly.',
      'Someone mentions, kindly, that you never used to be left-handed.',
      'Very far behind a wall, somebody who is exactly your height is still looking for the exit.',
    ],
  },
  stayed: {
    title: 'ENDING: THE NEXT SURVEYOR',
    lines: [
      'You close the door without going through.',
      'The tall thing waits, tape in hand. It is patient. So are you, now.',
      'You find a dry patch of carpet. You sharpen your pencil with your thumbnail.',
      'You write: "Calder & Voss, job #0615. Day one, I think."',
      '"If you\'re reading this, you leaned on it too."',
      'Your handwriting looks very familiar.',
    ],
  },
  falsified: {
    title: 'ENDING: FOURTEEN INCHES OFF',
    lines: [
      'HEIGHT: 14 inches. REACH: 31 feet. STRIDE: none. BREATH: inward only. NAME: left blank.',
      'You sign underneath, with your own hand, the way you always have.',
      'Behind you, something tries to stand up.',
      'It tries for a very long time.',
      'You step through. 1140 Orrin Street. 4:12 a.m. Rain on the windows.',
      'You measure the east wall. It is correct to a sixteenth of an inch.',
      'You measure it once. You do not lean on it.',
    ],
  },
  measured: {
    title: 'ENDING: COMPLETE DRAWING',
    lines: [
      'Height. Reach. Stride. Breath.',
      'It leans down very close and asks, in your voice, for the last one.',
      'You didn\'t mean to say it. It was just habit.',
      'A snap, as the tape goes home.',
      'Somewhere above you, a door closes, and footsteps you recognise walk away down Orrin Street.',
    ],
  },
};
