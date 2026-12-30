import { PlayButton } from '../music/PlayButton';
import { Options, type Props } from './shared';

export function Ear({ exercise, ...rest }: Props<'ear'>) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        {exercise.audio.map((example, i) => (
          <PlayButton key={i} example={example} label={exercise.audio.length > 1 ? `SOM ${i + 1}` : 'OUVIR'} />
        ))}
      </div>
      <Options options={exercise.options} answer={exercise.answer} {...rest} />
    </div>
  );
}
