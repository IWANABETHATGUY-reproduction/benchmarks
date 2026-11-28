import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2644 } from '../c26/c2644';
import { Component2645 } from '../c26/c2645';
import { Component2646 } from '../c26/c2646';

interface Item881<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode881 { Compact, Expanded, Hidden }

export interface Component881Props extends BaseProps {
  label?: string;
  initialMode?: Mode881;
  children?: ReactNode;
}

function computeItems881(seed: number, size: number): Item881[] {
  const items: Item881[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 397) % 997 });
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

export function Component881({ id, depth, className, onSelect, label = 'Component 881', initialMode = Mode881.Compact }: Component881Props) {
  const [mode, setMode] = useState<Mode881>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems881(397, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode881.Compact ? Mode881.Expanded : Mode881.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode881.Hidden) return null;

  return (
    <section className={classNames('component-881', className, mode === Mode881.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode881.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2644 id={id + '-2644'} depth={depth + 1} onSelect={onSelect} />
        <Component2645 id={id + '-2645'} depth={depth + 1} onSelect={onSelect} />
        <Component2646 id={id + '-2646'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
