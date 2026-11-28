// Imports a handful of names from libraries with very large barrel files.
// Good bundlers should only pull in the modules actually used.
import { createRoot } from 'react-dom/client';
import { debounce, groupBy, sortBy, uniqBy, chunk } from 'lodash-es';
import { format, addDays, differenceInCalendarDays, parseISO } from 'date-fns';
import { Camera, Heart, Settings, User, Search } from 'lucide-react';
import { Delete, Home, Menu, AccessAlarm, ThreeDRotation } from '@mui/icons-material';
import { Button, TextField, Card, CardContent } from '@mui/material';
import { fromEvent, map, filter, debounceTime } from 'rxjs';

const people = [
  { name: 'a', team: 'x', joined: '2024-01-02' },
  { name: 'b', team: 'y', joined: '2025-06-10' },
  { name: 'c', team: 'x', joined: '2023-11-30' },
];

function App() {
  const groups = groupBy(sortBy(uniqBy(people, 'name'), 'joined'), 'team');
  return (
    <Card>
      <CardContent>
        <TextField label="Search" />
        <Button startIcon={<Delete />}>Delete</Button>
        <Home /><Menu /><AccessAlarm /><ThreeDRotation />
        <Camera /><Heart /><Settings /><User /><Search />
        {Object.entries(groups).map(([team, members]) => (
          <div key={team}>
            {team}: {chunk(members, 2).length} pages,{' '}
            {members.map((m) => format(addDays(parseISO(m.joined), 1), 'yyyy-MM-dd')).join(', ')}{' '}
            ({differenceInCalendarDays(new Date(), parseISO(members[0].joined))} days)
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

fromEvent(window, 'resize')
  .pipe(debounceTime(100), map(() => window.innerWidth), filter((w) => w > 0))
  .subscribe(debounce((w) => console.log(w), 50));

createRoot(document.getElementById('root')).render(<App />);
