import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2560 } from '../c25/c2560';
import { Component2561 } from '../c25/c2561';
import { Component2562 } from '../c25/c2562';

interface Item853<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode853 { Compact, Expanded, Hidden }

export interface Component853Props extends BaseProps {
  label?: string;
  initialMode?: Mode853;
  children?: ReactNode;
}

function computeItems853(seed: number, size: number): Item853[] {
  const items: Item853[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 926) % 997 });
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

export function Component853({ id, depth, className, onSelect, label = 'Component 853', initialMode = Mode853.Compact }: Component853Props) {
  const [mode, setMode] = useState<Mode853>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems853(926, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode853.Compact ? Mode853.Expanded : Mode853.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode853.Hidden) return null;

  return (
    <section className={classNames('component-853', className, mode === Mode853.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode853.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2560 id={id + '-2560'} depth={depth + 1} onSelect={onSelect} />
        <Component2561 id={id + '-2561'} depth={depth + 1} onSelect={onSelect} />
        <Component2562 id={id + '-2562'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
