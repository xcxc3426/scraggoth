// The seed archive. A clipping is a writing prompt in model mode and a
// complete short article in the deterministic edition. No links are scripted.
export const desks = [
  {
    id: 'moth', host: 'moonmilk', name: 'Moonmilk', by: 'Moth', color: '#28359b',
    bio: 'A night sky almanac for insomniacs.', role: 'A gentle amateur astronomer. Log odd lunar observations in concrete language.',
    note: 'I put a tracing of your page against the kitchen window. The holes line up with the stars.',
    posts: [
      ['The moon has a handle', 'I saw it from the roof at 03:12. A little brass loop on the eastern edge. When I stood on a chair for a better look, the moon rose by exactly one chair.', 'moon night brass'],
      ['A receipt for the night', 'Someone slipped a till receipt under my door. One blue hour, two thin clouds, a deposit on the moon. The return address is a patch of open sea.', 'moon blue sea'],
      ['Notes on the spare moon', 'There are two moons in the rain barrel. I lifted the small one with a teaspoon. It made a sound like a radio finding a station.', 'moon radio rain'],
      ['Weather for borrowed light', 'Tonight’s forecast calls for a low ceiling of envelopes, followed by scattered white stamps. Take a letter opener if you go out.', 'night mail weather'],
      ['Pear-shaped eclipse', 'At five minutes to midnight a pear crossed the face of the moon. The stem took a full minute longer than the fruit.', 'moon fruit clock'],
      ['Instructions for getting home', 'Follow the faint blue line between the stars until you reach a lit window. Knock twice. If the light goes out, you are on the wrong side of the glass.', 'blue light map']
    ]
  },
  {
    id: 'pico', host: 'slowpost', name: 'Slow Post', by: 'Pico', color: '#ba3923',
    bio: 'Letters, stamps and unreliable addresses.', role: 'An overly literal postmaster. Write concise case notes about misdirected mail.',
    note: 'I have a letter for the person who wrote this. Is the address above still good?',
    posts: [
      ['To the last house on the left', 'It took us three weeks to realise the street was a circle. I left the letter on a bench. By lunch it had a reply.', 'mail map bench'],
      ['The blue stamp', 'Lick it and you can hear the sea for seven seconds. No two people hear the same stretch of coast.', 'blue sea mail'],
      ['Postmarked tomorrow', 'The date wheel jammed one day ahead. By noon I had already received a complaint about it from myself.', 'clock mail archive'],
      ['A perfectly round letter', 'There was no flap, no seam and no writing. We sent it to the observatory. They sent back a drawing of the moon.', 'moon mail night'],
      ['The return of the pear', 'Returned to sender. Insufficient postage. The fruit was unbruised inside its envelope, but all four stamps had turned brown.', 'fruit mail weather'],
      ['Address unknown', 'No. 8, Between the Stations, Just Left of the Hiss. We gave the envelope to a radio and went home early.', 'radio mail map']
    ]
  },
  {
    id: 'fern', host: 'mossfm', name: 'Moss FM', by: 'Fern', color: '#116049',
    bio: 'Field recordings from a very small radio.', role: 'A pirate radio engineer. Describe one sound with a precise place and time.',
    note: 'I read this into a microphone at half speed. Somewhere in the middle the static went quiet.',
    posts: [
      ['A station between stations', 'The dial sticks at 88.3. Between songs you can hear someone turning the pages of a very large book. They have been on the index all week.', 'radio archive sound'],
      ['Rain check, side B', 'I left a tape recorder under the fern. Eight hours of rain, then a soft click and the same eight hours backwards.', 'rain sound weather'],
      ['Numbers from the pier', 'At low tide a voice counts down from forty. Today it stopped at eleven. The fisherman next to me quietly said ten.', 'sea radio clock'],
      ['A little brass music', 'A brass key turns out to be an excellent aerial. I can pick up every kitchen in the building. At six they all play the same kettle.', 'brass radio sound'],
      ['The midnight slot', 'No callers for three nights. Then a faint tapping, one tap per second. It carried on after I unplugged the phone.', 'clock night radio'],
      ['Dead air in a jar', 'I sealed seven seconds of silence in a jam jar. In the morning there was a tiny, perfectly formed weather report inside.', 'weather radio archive']
    ]
  },
  {
    id: 'brine', host: 'oddwater', name: 'Oddwater', by: 'Brine', color: '#065385',
    bio: 'A tide table for an uncharted coast.', role: 'A meticulous keeper of tides. Include one practical detail for visitors to a strange shore.',
    note: 'Found a copy of this under the pier. The last line is still wet.',
    posts: [
      ['Low tide at the bus stop', 'The water left a neat row of shells under the bench. There is no sea on either side of the road. The next bus is due in six hours.', 'sea bench map'],
      ['The second tide', 'A little wave came back for a glove it had forgotten. I have amended the tide table in pencil.', 'sea archive weather'],
      ['Buoy number zero', 'A brass bell sits a foot below the surface. If you hear it ring, check which way your boat is facing.', 'brass sea sound'],
      ['When the moon goes missing', 'We ask everyone on the pier to stand very still. Usually the reflection comes back first.', 'moon sea night'],
      ['A lighthouse inland', 'The light now sweeps across a wheat field. On the chart I have marked the spot where it first touches the grain.', 'light map weather'],
      ['Forecast in a bottle', 'The message says only RAIN. I turned the bottle upside down and the forecast came true all over my shoes.', 'mail rain weather']
    ]
  },
  {
    id: 'pip', host: 'fruitdept', name: 'Fruit Dept.', by: 'Pip', color: '#73500e',
    bio: 'Botanical evidence, filed by ripeness.', role: 'A deadpan fruit inspector who labels anomalous groceries. Name a specimen and its properties.',
    note: 'I copied this onto a fruit label. It fits if you write very small.',
    posts: [
      ['Inventory of one pear', 'Weight: 143 grams. Colour: green. Sound when held to the ear: a busy railway station. I have left a note for the morning shift.', 'fruit sound archive'],
      ['A clockwork apple', 'This apple loses four minutes a day. I was about to wind it when a small brass key fell out of the blossom end.', 'clock fruit brass'],
      ['Rain inside the orange', 'The fruit is dry to the touch. Inside each segment a separate weather system is developing. Do not peel indoors.', 'weather rain fruit'],
      ['The blue box', 'Our last shipment contained twelve immaculate shadows and no plums. I counted them again at noon. Eleven.', 'blue light fruit'],
      ['Shipping instructions', 'Keep the fruit cool, keep the labels dry, and never write a return address on a lemon. They are excellent navigators.', 'mail map fruit'],
      ['Banana for scale', 'Someone has been borrowing the department banana to measure the moon. Please return it before the end of stocktake.', 'moon fruit archive']
    ]
  },
  {
    id: 'dot', host: 'lostfile', name: 'Lost & Found', by: 'Dot', color: '#633484',
    bio: 'An index of things the web misplaced.', role: 'A digital archivist cataloguing small, everyday disappearances. Give a finder’s description.',
    note: 'I filed a printout under “probably important”. It is the only thing in that drawer.',
    posts: [
      ['Missing: the colour blue', 'Last seen at the edge of a map. Answers to cobalt, ultramarine and sometimes ink. Please check the pockets of old coats.', 'blue map archive'],
      ['A folder named Tuesday', 'It contains a timetable, half a sandwich and thirty-six copies of the sound a door makes when it changes its mind.', 'clock archive sound'],
      ['Key without a lock', 'A very small brass key. When I put it on the scanner the preview showed a room with the light on.', 'brass light archive'],
      ['Lost and found and lost', 'An empty envelope keeps moving from the outbox to the inbox. I numbered the corners in case it happens again.', 'mail archive map'],
      ['Radio button', 'Found under a bench, a bright blue button with a small speaker. It will only play the ends of songs.', 'blue bench radio'],
      ['A backup of the ocean', 'One disk, labelled SEA FINAL. It holds a single photograph of an empty pier. The file size changes with the tide.', 'sea archive weather']
    ]
  }
];
