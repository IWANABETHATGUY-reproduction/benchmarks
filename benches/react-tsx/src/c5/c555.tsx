import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1666 } from '../c16/c1666';
import { Component1667 } from '../c16/c1667';
import { Component1668 } from '../c16/c1668';

interface Item555<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode555 { Compact, Expanded, Hidden }

export interface Component555Props extends BaseProps {
  label?: string;
  initialMode?: Mode555;
  children?: ReactNode;
}

function computeItems555(seed: number, size: number): Item555[] {
  const items: Item555[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 137) % 997 });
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

export function Component555({ id, depth, className, onSelect, label = 'Component 555', initialMode = Mode555.Compact }: Component555Props) {
  const [mode, setMode] = useState<Mode555>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems555(137, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode555.Compact ? Mode555.Expanded : Mode555.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode555.Hidden) return null;

  return (
    <section className={classNames('component-555', className, mode === Mode555.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode555.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1666 id={id + '-1666'} depth={depth + 1} onSelect={onSelect} />
        <Component1667 id={id + '-1667'} depth={depth + 1} onSelect={onSelect} />
        <Component1668 id={id + '-1668'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
