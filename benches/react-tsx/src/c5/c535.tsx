import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1606 } from '../c16/c1606';
import { Component1607 } from '../c16/c1607';
import { Component1608 } from '../c16/c1608';

interface Item535<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode535 { Compact, Expanded, Hidden }

export interface Component535Props extends BaseProps {
  label?: string;
  initialMode?: Mode535;
  children?: ReactNode;
}

function computeItems535(seed: number, size: number): Item535[] {
  const items: Item535[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 314) % 997 });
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

export function Component535({ id, depth, className, onSelect, label = 'Component 535', initialMode = Mode535.Compact }: Component535Props) {
  const [mode, setMode] = useState<Mode535>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems535(314, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode535.Compact ? Mode535.Expanded : Mode535.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode535.Hidden) return null;

  return (
    <section className={classNames('component-535', className, mode === Mode535.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode535.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1606 id={id + '-1606'} depth={depth + 1} onSelect={onSelect} />
        <Component1607 id={id + '-1607'} depth={depth + 1} onSelect={onSelect} />
        <Component1608 id={id + '-1608'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
