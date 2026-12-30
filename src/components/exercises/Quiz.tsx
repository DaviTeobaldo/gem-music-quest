import { Options, type Props } from './shared';

export function Quiz({ exercise, ...rest }: Props<'quiz'>) {
  return <Options options={exercise.options} answer={exercise.answer} {...rest} />;
}
