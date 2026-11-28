import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component52 } from './c52';
import { Component53 } from './c53';
import { Component54 } from './c54';

interface Item17<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode17 { Compact, Expanded, Hidden }

export interface Component17Props extends BaseProps {
  label?: string;
  initialMode?: Mode17;
  children?: ReactNode;
}

function computeItems17(seed: number, size: number): Item17[] {
  const items: Item17[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 67) % 997 });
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

export function Component17({ id, depth, className, onSelect, label = 'Component 17', initialMode = Mode17.Compact }: Component17Props) {
  const [mode, setMode] = useState<Mode17>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems17(67, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode17.Compact ? Mode17.Expanded : Mode17.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode17.Hidden) return null;

  return (
    <section className={classNames('component-17', className, mode === Mode17.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode17.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component52 id={id + '-52'} depth={depth + 1} onSelect={onSelect} />
        <Component53 id={id + '-53'} depth={depth + 1} onSelect={onSelect} />
        <Component54 id={id + '-54'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
