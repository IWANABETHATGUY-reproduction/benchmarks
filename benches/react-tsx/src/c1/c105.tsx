import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component316 } from '../c3/c316';
import { Component317 } from '../c3/c317';
import { Component318 } from '../c3/c318';

interface Item105<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode105 { Compact, Expanded, Hidden }

export interface Component105Props extends BaseProps {
  label?: string;
  initialMode?: Mode105;
  children?: ReactNode;
}

function computeItems105(seed: number, size: number): Item105[] {
  const items: Item105[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 792) % 997 });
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

export function Component105({ id, depth, className, onSelect, label = 'Component 105', initialMode = Mode105.Compact }: Component105Props) {
  const [mode, setMode] = useState<Mode105>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems105(792, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode105.Compact ? Mode105.Expanded : Mode105.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode105.Hidden) return null;

  return (
    <section className={classNames('component-105', className, mode === Mode105.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode105.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component316 id={id + '-316'} depth={depth + 1} onSelect={onSelect} />
        <Component317 id={id + '-317'} depth={depth + 1} onSelect={onSelect} />
        <Component318 id={id + '-318'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
