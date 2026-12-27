// Every screen, and every sheet that slides up over a screen, by name.
import { home, whatNot } from './home.js';
import { itemEditor, newLook, where } from './look.js';
import { changeScreen, scoreScreen, whichMissing, whichNot } from './score.js';
import { addWhat, closet, piece } from './closet.js';
import { buy, product } from './buy.js';
import { city, days, saved, settings, setup, wipe } from './more.js';

export const SCREENS = { home, new: newLook, item: itemEditor, score: scoreScreen, change: changeScreen, closet, piece, buy, product, setup, settings, city, days, saved };
export const SHEETS = { whatNot, where, whichMissing, whichNot, addWhat, wipe };
