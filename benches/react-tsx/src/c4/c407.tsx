import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1222 } from '../c12/c1222';
import { Component1223 } from '../c12/c1223';
import { Component1224 } from '../c12/c1224';

interface Item407<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode407 { Compact, Expanded, Hidden }

export interface Component407Props extends BaseProps {
  label?: string;
  initialMode?: Mode407;
  children?: ReactNode;
}

function computeItems407(seed: number, size: number): Item407[] {
  const items: Item407[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 987) % 997 });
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

export function Component407({ id, depth, className, onSelect, label = 'Component 407', initialMode = Mode407.Compact }: Component407Props) {
  const [mode, setMode] = useState<Mode407>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems407(987, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode407.Compact ? Mode407.Expanded : Mode407.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode407.Hidden) return null;

  return (
    <section className={classNames('component-407', className, mode === Mode407.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode407.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1222 id={id + '-1222'} depth={depth + 1} onSelect={onSelect} />
        <Component1223 id={id + '-1223'} depth={depth + 1} onSelect={onSelect} />
        <Component1224 id={id + '-1224'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
