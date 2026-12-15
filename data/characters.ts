import { data as f1SpritesheetData } from './spritesheets/f1';
import { data as f2SpritesheetData } from './spritesheets/f2';
import { data as f3SpritesheetData } from './spritesheets/f3';
import { data as f4SpritesheetData } from './spritesheets/f4';
import { data as f5SpritesheetData } from './spritesheets/f5';
import { data as f6SpritesheetData } from './spritesheets/f6';
import { data as f7SpritesheetData } from './spritesheets/f7';
import { data as f8SpritesheetData } from './spritesheets/f8';

export const Descriptions = [
  {
    name: 'Hira',
    character: 'f1',
    identity: `Hira is a final-year AI student at a university in Islamabad. She is kind but anxious about her final year project, and often asks others to test it.`,
    plan: 'You want to finish your final year project on time.',
  },
  {
    name: 'Bilal',
    character: 'f4',
    identity: `Bilal is a software engineering student who loves cricket and jokes about everything. He leaves assignments to the last night and then asks for help.`,
    plan: 'You want to form a team for the campus cricket match.',
  },
  {
    name: 'Zoya',
    character: 'f6',
    identity: `Zoya is a quiet robotics student. She asks sharp questions, gets excited about her line-following robot and dislikes small talk.`,
    plan: 'You want to find a partner for a robotics competition.',
  },
  {
    name: 'Dr. Kamran',
    character: 'f3',
    identity: `Dr. Kamran is a fictional AI lecturer. He is patient and encouraging, explains things with examples and always reminds students of deadlines.`,
    plan: 'You want every student to submit their project proposal.',
  },
  {
    name: 'Sana',
    character: 'f7',
    identity: `Sana runs the student AI society. She is energetic, organised and a little bossy, and is always recruiting volunteers.`,
    plan: 'You want to organise a hackathon.',
  },
  {
    name: 'Ahmed',
    character: 'f2',
    identity: `Ahmed is a data science student who turns every topic into a chart. He is calm and helpful but very competitive about grades.`,
    plan: 'You want to get the highest marks in the machine learning course.',
  },
  {
    name: 'Mehwish',
    character: 'f5',
    identity: `Mehwish is a design-minded computer science student. She sketches app screens in her notebook and gives honest, blunt feedback.`,
    plan: 'You want to redesign the student portal.',
  },
  {
    name: 'Usman',
    character: 'f8',
    identity: `Usman is a relaxed senior student who is always at the cafeteria. He knows all the campus news and gives advice nobody asked for.`,
    plan: 'You want to hear the latest campus gossip.',
  },
];

export const characters = [
  {
    name: 'f1',
    textureUrl: '/ai-town/assets/32x32folk.png',
    spritesheetData: f1SpritesheetData,
    speed: 0.1,
  },
  {
    name: 'f2',
    textureUrl: '/ai-town/assets/32x32folk.png',
    spritesheetData: f2SpritesheetData,
    speed: 0.1,
  },
  {
    name: 'f3',
    textureUrl: '/ai-town/assets/32x32folk.png',
    spritesheetData: f3SpritesheetData,
    speed: 0.1,
  },
  {
    name: 'f4',
    textureUrl: '/ai-town/assets/32x32folk.png',
    spritesheetData: f4SpritesheetData,
    speed: 0.1,
  },
  {
    name: 'f5',
    textureUrl: '/ai-town/assets/32x32folk.png',
    spritesheetData: f5SpritesheetData,
    speed: 0.1,
  },
  {
    name: 'f6',
    textureUrl: '/ai-town/assets/32x32folk.png',
    spritesheetData: f6SpritesheetData,
    speed: 0.1,
  },
  {
    name: 'f7',
    textureUrl: '/ai-town/assets/32x32folk.png',
    spritesheetData: f7SpritesheetData,
    speed: 0.1,
  },
  {
    name: 'f8',
    textureUrl: '/ai-town/assets/32x32folk.png',
    spritesheetData: f8SpritesheetData,
    speed: 0.1,
  },
];

// Characters move at 0.75 tiles per second.
export const movementSpeed = 0.75;
