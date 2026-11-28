import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component580 } from '../c5/c580';
import { Component581 } from '../c5/c581';
import { Component582 } from '../c5/c582';

interface Item193<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode193 { Compact, Expanded, Hidden }

export interface Component193Props extends BaseProps {
  label?: string;
  initialMode?: Mode193;
  children?: ReactNode;
}

function computeItems193(seed: number, size: number): Item193[] {
  const items: Item193[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 379) % 997 });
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

export function Component193({ id, depth, className, onSelect, label = 'Component 193', initialMode = Mode193.Compact }: Component193Props) {
  const [mode, setMode] = useState<Mode193>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems193(379, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode193.Compact ? Mode193.Expanded : Mode193.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode193.Hidden) return null;

  return (
    <section className={classNames('component-193', className, mode === Mode193.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode193.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component580 id={id + '-580'} depth={depth + 1} onSelect={onSelect} />
        <Component581 id={id + '-581'} depth={depth + 1} onSelect={onSelect} />
        <Component582 id={id + '-582'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
