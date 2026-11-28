import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1981 } from '../c19/c1981';
import { Component1982 } from '../c19/c1982';
import { Component1983 } from '../c19/c1983';

interface Item660<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode660 { Compact, Expanded, Hidden }

export interface Component660Props extends BaseProps {
  label?: string;
  initialMode?: Mode660;
  children?: ReactNode;
}

function computeItems660(seed: number, size: number): Item660[] {
  const items: Item660[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 684) % 997 });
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

export function Component660({ id, depth, className, onSelect, label = 'Component 660', initialMode = Mode660.Compact }: Component660Props) {
  const [mode, setMode] = useState<Mode660>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems660(684, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode660.Compact ? Mode660.Expanded : Mode660.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode660.Hidden) return null;

  return (
    <section className={classNames('component-660', className, mode === Mode660.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode660.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1981 id={id + '-1981'} depth={depth + 1} onSelect={onSelect} />
        <Component1982 id={id + '-1982'} depth={depth + 1} onSelect={onSelect} />
        <Component1983 id={id + '-1983'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
