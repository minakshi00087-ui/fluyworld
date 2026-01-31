import { ArtStyle, Genre, StoryTone } from './types';

export const GENRE_OPTIONS = Object.values(Genre);
export const ART_STYLE_OPTIONS = Object.values(ArtStyle);
export const TONE_OPTIONS = Object.values(StoryTone);

export const SAMPLE_SCRIPT = `
Title: The Last Train to Tokyo

Characters:
Kenji: A tired salaryman (25).
Yuki: A mysterious girl with glowing eyes (??).

Scene: Interior of a commuter train, late at night. Rain is pouring outside.

Kenji sits alone in the car, staring at his phone. The lights flicker.
Suddenly, the train stops. The doors open, but there is no station. Just a forest of neon cherry blossoms.
Yuki steps onto the train. She is soaking wet but smiling.
Kenji looks up, startled.
"Is this... Roppongi?" Kenji asks.
Yuki giggles. "No, silly. This is the Spirit Line. Do you have your ticket?"
`;
