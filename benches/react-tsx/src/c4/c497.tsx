import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1492 } from '../c14/c1492';
import { Component1493 } from '../c14/c1493';
import { Component1494 } from '../c14/c1494';

interface Item497<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode497 { Compact, Expanded, Hidden }

export interface Component497Props extends BaseProps {
  label?: string;
  initialMode?: Mode497;
  children?: ReactNode;
}

function computeItems497(seed: number, size: number): Item497[] {
  const items: Item497[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 750) % 997 });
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

export function Component497({ id, depth, className, onSelect, label = 'Component 497', initialMode = Mode497.Compact }: Component497Props) {
  const [mode, setMode] = useState<Mode497>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems497(750, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode497.Compact ? Mode497.Expanded : Mode497.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode497.Hidden) return null;

  return (
    <section className={classNames('component-497', className, mode === Mode497.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode497.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1492 id={id + '-1492'} depth={depth + 1} onSelect={onSelect} />
        <Component1493 id={id + '-1493'} depth={depth + 1} onSelect={onSelect} />
        <Component1494 id={id + '-1494'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
