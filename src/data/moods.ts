import { EnergyLevel, MoodId, PlaylistLength } from "@/types/music";

export interface MoodOption {
  id: MoodId;
  label: string;
  hint: string;
}

export const MOOD_OPTIONS: MoodOption[] = [
  { id: "shadi", label: "Shadi", hint: "Grand wedding anthems & classics" },
  { id: "mehndi", label: "Mehndi", hint: "Upbeat folk & dholki grooves" },
  { id: "baraat", label: "Baraat", hint: "Full-power dhol & band-baaja bangers" },
  { id: "haldi", label: "Haldi", hint: "Bright, joyful morning celebration" },
  { id: "bachelor-party", label: "Bachelor Party", hint: "Late-night club & party hits" },
  { id: "sangeet", label: "Sangeet", hint: "Choreo-ready crowd pleasers" },
  { id: "festival", label: "Festivals", hint: "Diwali, Navratri, Eid & celebrations" },
  { id: "house-party", label: "House Party", hint: "Living room turned dancefloor" },
  { id: "road-trip", label: "Road Trip", hint: "Windows down, highway vibes" },
  { id: "gym-workout", label: "Gym / Workout", hint: "Heavy bass & high BPM" },
  { id: "chill-evening", label: "Chill Evening", hint: "Unplugged & easy-going" },
  { id: "romantic-night", label: "Romantic Night", hint: "Slow melodies & duets" },
  { id: "holi-celebration", label: "Holi Celebration", hint: "Rang barse & fagua bangers" },
  { id: "chhath-celebration", label: "Chhath Celebration", hint: "Sacred ghat & festive geet" },
  { id: "family-function", label: "Family Function", hint: "All-ages crowd favorites" },
  { id: "dance-night", label: "Dance Night", hint: "Non-stop floor fillers" },
];

export const ENERGY_OPTIONS: { id: EnergyLevel; label: string; desc: string }[] = [
  { id: "chill", label: "Chill", desc: "Laid-back, acoustic, and soulful" },
  { id: "balanced", label: "Balanced", desc: "Smooth mix of grooves and hooks" },
  { id: "high", label: "High Energy", desc: "Upbeat bangers to lift the room" },
  { id: "full-power", label: "Full Power", desc: "Maximum bass, zero slowdowns" },
];

export const LENGTH_OPTIONS: { id: PlaylistLength; label: string; targetCount: number }[] = [
  { id: "10", label: "10 songs", targetCount: 10 },
  { id: "20", label: "20 songs", targetCount: 20 },
  { id: "30", label: "30 songs", targetCount: 30 },
  { id: "60m", label: "60 minutes", targetCount: 16 },
];
