import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1006 } from '../c10/c1006';
import { Component1007 } from '../c10/c1007';
import { Component1008 } from '../c10/c1008';

interface Item335<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode335 { Compact, Expanded, Hidden }

export interface Component335Props extends BaseProps {
  label?: string;
  initialMode?: Mode335;
  children?: ReactNode;
}

function computeItems335(seed: number, size: number): Item335[] {
  const items: Item335[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 408) % 997 });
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

export function Component335({ id, depth, className, onSelect, label = 'Component 335', initialMode = Mode335.Compact }: Component335Props) {
  const [mode, setMode] = useState<Mode335>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems335(408, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode335.Compact ? Mode335.Expanded : Mode335.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode335.Hidden) return null;

  return (
    <section className={classNames('component-335', className, mode === Mode335.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode335.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1006 id={id + '-1006'} depth={depth + 1} onSelect={onSelect} />
        <Component1007 id={id + '-1007'} depth={depth + 1} onSelect={onSelect} />
        <Component1008 id={id + '-1008'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
