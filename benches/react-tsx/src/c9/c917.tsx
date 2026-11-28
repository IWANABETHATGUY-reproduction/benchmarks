import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2752 } from '../c27/c2752';
import { Component2753 } from '../c27/c2753';
import { Component2754 } from '../c27/c2754';

interface Item917<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode917 { Compact, Expanded, Hidden }

export interface Component917Props extends BaseProps {
  label?: string;
  initialMode?: Mode917;
  children?: ReactNode;
}

function computeItems917(seed: number, size: number): Item917[] {
  const items: Item917[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 835) % 997 });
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

export function Component917({ id, depth, className, onSelect, label = 'Component 917', initialMode = Mode917.Compact }: Component917Props) {
  const [mode, setMode] = useState<Mode917>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems917(835, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode917.Compact ? Mode917.Expanded : Mode917.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode917.Hidden) return null;

  return (
    <section className={classNames('component-917', className, mode === Mode917.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode917.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2752 id={id + '-2752'} depth={depth + 1} onSelect={onSelect} />
        <Component2753 id={id + '-2753'} depth={depth + 1} onSelect={onSelect} />
        <Component2754 id={id + '-2754'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
