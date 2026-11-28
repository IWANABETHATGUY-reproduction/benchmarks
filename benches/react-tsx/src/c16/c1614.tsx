import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4843 } from '../c48/c4843';
import { Component4844 } from '../c48/c4844';
import { Component4845 } from '../c48/c4845';

interface Item1614<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1614 { Compact, Expanded, Hidden }

export interface Component1614Props extends BaseProps {
  label?: string;
  initialMode?: Mode1614;
  children?: ReactNode;
}

function computeItems1614(seed: number, size: number): Item1614[] {
  const items: Item1614[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 513) % 997 });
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

export function Component1614({ id, depth, className, onSelect, label = 'Component 1614', initialMode = Mode1614.Compact }: Component1614Props) {
  const [mode, setMode] = useState<Mode1614>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1614(513, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1614.Compact ? Mode1614.Expanded : Mode1614.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1614.Hidden) return null;

  return (
    <section className={classNames('component-1614', className, mode === Mode1614.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1614.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4843 id={id + '-4843'} depth={depth + 1} onSelect={onSelect} />
        <Component4844 id={id + '-4844'} depth={depth + 1} onSelect={onSelect} />
        <Component4845 id={id + '-4845'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
