import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2071 } from '../c20/c2071';
import { Component2072 } from '../c20/c2072';
import { Component2073 } from '../c20/c2073';

interface Item690<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode690 { Compact, Expanded, Hidden }

export interface Component690Props extends BaseProps {
  label?: string;
  initialMode?: Mode690;
  children?: ReactNode;
}

function computeItems690(seed: number, size: number): Item690[] {
  const items: Item690[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 551) % 997 });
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

export function Component690({ id, depth, className, onSelect, label = 'Component 690', initialMode = Mode690.Compact }: Component690Props) {
  const [mode, setMode] = useState<Mode690>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems690(551, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode690.Compact ? Mode690.Expanded : Mode690.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode690.Hidden) return null;

  return (
    <section className={classNames('component-690', className, mode === Mode690.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode690.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2071 id={id + '-2071'} depth={depth + 1} onSelect={onSelect} />
        <Component2072 id={id + '-2072'} depth={depth + 1} onSelect={onSelect} />
        <Component2073 id={id + '-2073'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
