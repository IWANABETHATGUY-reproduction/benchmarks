import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4780 } from '../c47/c4780';
import { Component4781 } from '../c47/c4781';
import { Component4782 } from '../c47/c4782';

interface Item1593<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1593 { Compact, Expanded, Hidden }

export interface Component1593Props extends BaseProps {
  label?: string;
  initialMode?: Mode1593;
  children?: ReactNode;
}

function computeItems1593(seed: number, size: number): Item1593[] {
  const items: Item1593[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 223) % 997 });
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

export function Component1593({ id, depth, className, onSelect, label = 'Component 1593', initialMode = Mode1593.Compact }: Component1593Props) {
  const [mode, setMode] = useState<Mode1593>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1593(223, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1593.Compact ? Mode1593.Expanded : Mode1593.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1593.Hidden) return null;

  return (
    <section className={classNames('component-1593', className, mode === Mode1593.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1593.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4780 id={id + '-4780'} depth={depth + 1} onSelect={onSelect} />
        <Component4781 id={id + '-4781'} depth={depth + 1} onSelect={onSelect} />
        <Component4782 id={id + '-4782'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
