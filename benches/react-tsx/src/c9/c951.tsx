import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2854 } from '../c28/c2854';
import { Component2855 } from '../c28/c2855';
import { Component2856 } from '../c28/c2856';

interface Item951<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode951 { Compact, Expanded, Hidden }

export interface Component951Props extends BaseProps {
  label?: string;
  initialMode?: Mode951;
  children?: ReactNode;
}

function computeItems951(seed: number, size: number): Item951[] {
  const items: Item951[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 744) % 997 });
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

export function Component951({ id, depth, className, onSelect, label = 'Component 951', initialMode = Mode951.Compact }: Component951Props) {
  const [mode, setMode] = useState<Mode951>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems951(744, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode951.Compact ? Mode951.Expanded : Mode951.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode951.Hidden) return null;

  return (
    <section className={classNames('component-951', className, mode === Mode951.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode951.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2854 id={id + '-2854'} depth={depth + 1} onSelect={onSelect} />
        <Component2855 id={id + '-2855'} depth={depth + 1} onSelect={onSelect} />
        <Component2856 id={id + '-2856'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
