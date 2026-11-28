import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4033 } from '../c40/c4033';
import { Component4034 } from '../c40/c4034';
import { Component4035 } from '../c40/c4035';

interface Item1344<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1344 { Compact, Expanded, Hidden }

export interface Component1344Props extends BaseProps {
  label?: string;
  initialMode?: Mode1344;
  children?: ReactNode;
}

function computeItems1344(seed: number, size: number): Item1344[] {
  const items: Item1344[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 320) % 997 });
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

export function Component1344({ id, depth, className, onSelect, label = 'Component 1344', initialMode = Mode1344.Compact }: Component1344Props) {
  const [mode, setMode] = useState<Mode1344>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1344(320, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1344.Compact ? Mode1344.Expanded : Mode1344.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1344.Hidden) return null;

  return (
    <section className={classNames('component-1344', className, mode === Mode1344.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1344.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4033 id={id + '-4033'} depth={depth + 1} onSelect={onSelect} />
        <Component4034 id={id + '-4034'} depth={depth + 1} onSelect={onSelect} />
        <Component4035 id={id + '-4035'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
