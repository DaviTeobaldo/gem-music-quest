import { Score } from '../music/Score';
import { Options, type Props } from './shared';

export function ScoreId({ exercise, ...rest }: Props<'scoreId'>) {
  return (
    <div className="space-y-4">
      <Score spec={exercise.score} label="Partitura da questão" />
      <Options options={exercise.options} answer={exercise.answer} {...rest} />
    </div>
  );
}
