import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2641 } from '../c26/c2641';
import { Component2642 } from '../c26/c2642';
import { Component2643 } from '../c26/c2643';

interface Item880<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode880 { Compact, Expanded, Hidden }

export interface Component880Props extends BaseProps {
  label?: string;
  initialMode?: Mode880;
  children?: ReactNode;
}

function computeItems880(seed: number, size: number): Item880[] {
  const items: Item880[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 263) % 997 });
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

export function Component880({ id, depth, className, onSelect, label = 'Component 880', initialMode = Mode880.Compact }: Component880Props) {
  const [mode, setMode] = useState<Mode880>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems880(263, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode880.Compact ? Mode880.Expanded : Mode880.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode880.Hidden) return null;

  return (
    <section className={classNames('component-880', className, mode === Mode880.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode880.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2641 id={id + '-2641'} depth={depth + 1} onSelect={onSelect} />
        <Component2642 id={id + '-2642'} depth={depth + 1} onSelect={onSelect} />
        <Component2643 id={id + '-2643'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
