import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2383 } from '../c23/c2383';
import { Component2384 } from '../c23/c2384';
import { Component2385 } from '../c23/c2385';

interface Item794<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode794 { Compact, Expanded, Hidden }

export interface Component794Props extends BaseProps {
  label?: string;
  initialMode?: Mode794;
  children?: ReactNode;
}

function computeItems794(seed: number, size: number): Item794[] {
  const items: Item794[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 164) % 997 });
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

export function Component794({ id, depth, className, onSelect, label = 'Component 794', initialMode = Mode794.Compact }: Component794Props) {
  const [mode, setMode] = useState<Mode794>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems794(164, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode794.Compact ? Mode794.Expanded : Mode794.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode794.Hidden) return null;

  return (
    <section className={classNames('component-794', className, mode === Mode794.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode794.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2383 id={id + '-2383'} depth={depth + 1} onSelect={onSelect} />
        <Component2384 id={id + '-2384'} depth={depth + 1} onSelect={onSelect} />
        <Component2385 id={id + '-2385'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
