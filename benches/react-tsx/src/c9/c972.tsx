import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2917 } from '../c29/c2917';
import { Component2918 } from '../c29/c2918';
import { Component2919 } from '../c29/c2919';

interface Item972<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode972 { Compact, Expanded, Hidden }

export interface Component972Props extends BaseProps {
  label?: string;
  initialMode?: Mode972;
  children?: ReactNode;
}

function computeItems972(seed: number, size: number): Item972[] {
  const items: Item972[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 206) % 997 });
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

export function Component972({ id, depth, className, onSelect, label = 'Component 972', initialMode = Mode972.Compact }: Component972Props) {
  const [mode, setMode] = useState<Mode972>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems972(206, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode972.Compact ? Mode972.Expanded : Mode972.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode972.Hidden) return null;

  return (
    <section className={classNames('component-972', className, mode === Mode972.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode972.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2917 id={id + '-2917'} depth={depth + 1} onSelect={onSelect} />
        <Component2918 id={id + '-2918'} depth={depth + 1} onSelect={onSelect} />
        <Component2919 id={id + '-2919'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
