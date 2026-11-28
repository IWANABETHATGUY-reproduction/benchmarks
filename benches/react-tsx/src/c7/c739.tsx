import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2218 } from '../c22/c2218';
import { Component2219 } from '../c22/c2219';
import { Component2220 } from '../c22/c2220';

interface Item739<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode739 { Compact, Expanded, Hidden }

export interface Component739Props extends BaseProps {
  label?: string;
  initialMode?: Mode739;
  children?: ReactNode;
}

function computeItems739(seed: number, size: number): Item739[] {
  const items: Item739[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 78) % 997 });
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

export function Component739({ id, depth, className, onSelect, label = 'Component 739', initialMode = Mode739.Compact }: Component739Props) {
  const [mode, setMode] = useState<Mode739>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems739(78, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode739.Compact ? Mode739.Expanded : Mode739.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode739.Hidden) return null;

  return (
    <section className={classNames('component-739', className, mode === Mode739.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode739.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2218 id={id + '-2218'} depth={depth + 1} onSelect={onSelect} />
        <Component2219 id={id + '-2219'} depth={depth + 1} onSelect={onSelect} />
        <Component2220 id={id + '-2220'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
