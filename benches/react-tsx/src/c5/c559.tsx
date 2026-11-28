import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1678 } from '../c16/c1678';
import { Component1679 } from '../c16/c1679';
import { Component1680 } from '../c16/c1680';

interface Item559<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode559 { Compact, Expanded, Hidden }

export interface Component559Props extends BaseProps {
  label?: string;
  initialMode?: Mode559;
  children?: ReactNode;
}

function computeItems559(seed: number, size: number): Item559[] {
  const items: Item559[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 441) % 997 });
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

export function Component559({ id, depth, className, onSelect, label = 'Component 559', initialMode = Mode559.Compact }: Component559Props) {
  const [mode, setMode] = useState<Mode559>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems559(441, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode559.Compact ? Mode559.Expanded : Mode559.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode559.Hidden) return null;

  return (
    <section className={classNames('component-559', className, mode === Mode559.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode559.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1678 id={id + '-1678'} depth={depth + 1} onSelect={onSelect} />
        <Component1679 id={id + '-1679'} depth={depth + 1} onSelect={onSelect} />
        <Component1680 id={id + '-1680'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
