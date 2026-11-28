import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2713 } from '../c27/c2713';
import { Component2714 } from '../c27/c2714';
import { Component2715 } from '../c27/c2715';

interface Item904<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode904 { Compact, Expanded, Hidden }

export interface Component904Props extends BaseProps {
  label?: string;
  initialMode?: Mode904;
  children?: ReactNode;
}

function computeItems904(seed: number, size: number): Item904[] {
  const items: Item904[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 147) % 997 });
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

export function Component904({ id, depth, className, onSelect, label = 'Component 904', initialMode = Mode904.Compact }: Component904Props) {
  const [mode, setMode] = useState<Mode904>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems904(147, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode904.Compact ? Mode904.Expanded : Mode904.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode904.Hidden) return null;

  return (
    <section className={classNames('component-904', className, mode === Mode904.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode904.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2713 id={id + '-2713'} depth={depth + 1} onSelect={onSelect} />
        <Component2714 id={id + '-2714'} depth={depth + 1} onSelect={onSelect} />
        <Component2715 id={id + '-2715'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
