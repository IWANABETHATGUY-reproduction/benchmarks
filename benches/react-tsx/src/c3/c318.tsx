import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component955 } from '../c9/c955';
import { Component956 } from '../c9/c956';
import { Component957 } from '../c9/c957';

interface Item318<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode318 { Compact, Expanded, Hidden }

export interface Component318Props extends BaseProps {
  label?: string;
  initialMode?: Mode318;
  children?: ReactNode;
}

function computeItems318(seed: number, size: number): Item318[] {
  const items: Item318[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 221) % 997 });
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

export function Component318({ id, depth, className, onSelect, label = 'Component 318', initialMode = Mode318.Compact }: Component318Props) {
  const [mode, setMode] = useState<Mode318>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems318(221, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode318.Compact ? Mode318.Expanded : Mode318.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode318.Hidden) return null;

  return (
    <section className={classNames('component-318', className, mode === Mode318.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode318.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component955 id={id + '-955'} depth={depth + 1} onSelect={onSelect} />
        <Component956 id={id + '-956'} depth={depth + 1} onSelect={onSelect} />
        <Component957 id={id + '-957'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
