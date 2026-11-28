import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1780 } from '../c17/c1780';
import { Component1781 } from '../c17/c1781';
import { Component1782 } from '../c17/c1782';

interface Item593<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode593 { Compact, Expanded, Hidden }

export interface Component593Props extends BaseProps {
  label?: string;
  initialMode?: Mode593;
  children?: ReactNode;
}

function computeItems593(seed: number, size: number): Item593[] {
  const items: Item593[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 958) % 997 });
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

export function Component593({ id, depth, className, onSelect, label = 'Component 593', initialMode = Mode593.Compact }: Component593Props) {
  const [mode, setMode] = useState<Mode593>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems593(958, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode593.Compact ? Mode593.Expanded : Mode593.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode593.Hidden) return null;

  return (
    <section className={classNames('component-593', className, mode === Mode593.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode593.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1780 id={id + '-1780'} depth={depth + 1} onSelect={onSelect} />
        <Component1781 id={id + '-1781'} depth={depth + 1} onSelect={onSelect} />
        <Component1782 id={id + '-1782'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
