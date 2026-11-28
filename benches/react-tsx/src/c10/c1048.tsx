import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3145 } from '../c31/c3145';
import { Component3146 } from '../c31/c3146';
import { Component3147 } from '../c31/c3147';

interface Item1048<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1048 { Compact, Expanded, Hidden }

export interface Component1048Props extends BaseProps {
  label?: string;
  initialMode?: Mode1048;
  children?: ReactNode;
}

function computeItems1048(seed: number, size: number): Item1048[] {
  const items: Item1048[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 960) % 997 });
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

export function Component1048({ id, depth, className, onSelect, label = 'Component 1048', initialMode = Mode1048.Compact }: Component1048Props) {
  const [mode, setMode] = useState<Mode1048>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1048(960, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1048.Compact ? Mode1048.Expanded : Mode1048.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1048.Hidden) return null;

  return (
    <section className={classNames('component-1048', className, mode === Mode1048.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1048.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3145 id={id + '-3145'} depth={depth + 1} onSelect={onSelect} />
        <Component3146 id={id + '-3146'} depth={depth + 1} onSelect={onSelect} />
        <Component3147 id={id + '-3147'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
