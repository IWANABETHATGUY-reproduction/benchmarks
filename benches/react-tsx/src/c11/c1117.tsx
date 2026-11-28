import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3352 } from '../c33/c3352';
import { Component3353 } from '../c33/c3353';
import { Component3354 } from '../c33/c3354';

interface Item1117<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1117 { Compact, Expanded, Hidden }

export interface Component1117Props extends BaseProps {
  label?: string;
  initialMode?: Mode1117;
  children?: ReactNode;
}

function computeItems1117(seed: number, size: number): Item1117[] {
  const items: Item1117[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 965) % 997 });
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

export function Component1117({ id, depth, className, onSelect, label = 'Component 1117', initialMode = Mode1117.Compact }: Component1117Props) {
  const [mode, setMode] = useState<Mode1117>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1117(965, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1117.Compact ? Mode1117.Expanded : Mode1117.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1117.Hidden) return null;

  return (
    <section className={classNames('component-1117', className, mode === Mode1117.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1117.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3352 id={id + '-3352'} depth={depth + 1} onSelect={onSelect} />
        <Component3353 id={id + '-3353'} depth={depth + 1} onSelect={onSelect} />
        <Component3354 id={id + '-3354'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
