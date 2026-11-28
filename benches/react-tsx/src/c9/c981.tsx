import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2944 } from '../c29/c2944';
import { Component2945 } from '../c29/c2945';
import { Component2946 } from '../c29/c2946';

interface Item981<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode981 { Compact, Expanded, Hidden }

export interface Component981Props extends BaseProps {
  label?: string;
  initialMode?: Mode981;
  children?: ReactNode;
}

function computeItems981(seed: number, size: number): Item981[] {
  const items: Item981[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 888) % 997 });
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

export function Component981({ id, depth, className, onSelect, label = 'Component 981', initialMode = Mode981.Compact }: Component981Props) {
  const [mode, setMode] = useState<Mode981>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems981(888, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode981.Compact ? Mode981.Expanded : Mode981.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode981.Hidden) return null;

  return (
    <section className={classNames('component-981', className, mode === Mode981.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode981.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2944 id={id + '-2944'} depth={depth + 1} onSelect={onSelect} />
        <Component2945 id={id + '-2945'} depth={depth + 1} onSelect={onSelect} />
        <Component2946 id={id + '-2946'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
