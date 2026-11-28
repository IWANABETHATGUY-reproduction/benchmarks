import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';


interface Item4076<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode4076 { Compact, Expanded, Hidden }

export interface Component4076Props extends BaseProps {
  label?: string;
  initialMode?: Mode4076;
  children?: ReactNode;
}

function computeItems4076(seed: number, size: number): Item4076[] {
  const items: Item4076[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 630) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component4076({ id, depth, className, onSelect, label = 'Component 4076', initialMode = Mode4076.Compact }: Component4076Props) {
  const [mode, setMode] = useState<Mode4076>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems4076(630, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode4076.Compact ? Mode4076.Expanded : Mode4076.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode4076.Hidden) return null;

  return (
    <section className={classNames('component-4076', className, mode === Mode4076.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode4076.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">

      </div>
    </section>
  );
}
