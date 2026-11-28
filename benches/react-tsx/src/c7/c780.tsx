import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2341 } from '../c23/c2341';
import { Component2342 } from '../c23/c2342';
import { Component2343 } from '../c23/c2343';

interface Item780<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode780 { Compact, Expanded, Hidden }

export interface Component780Props extends BaseProps {
  label?: string;
  initialMode?: Mode780;
  children?: ReactNode;
}

function computeItems780(seed: number, size: number): Item780[] {
  const items: Item780[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 804) % 997 });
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

export function Component780({ id, depth, className, onSelect, label = 'Component 780', initialMode = Mode780.Compact }: Component780Props) {
  const [mode, setMode] = useState<Mode780>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems780(804, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode780.Compact ? Mode780.Expanded : Mode780.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode780.Hidden) return null;

  return (
    <section className={classNames('component-780', className, mode === Mode780.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode780.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2341 id={id + '-2341'} depth={depth + 1} onSelect={onSelect} />
        <Component2342 id={id + '-2342'} depth={depth + 1} onSelect={onSelect} />
        <Component2343 id={id + '-2343'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
