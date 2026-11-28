import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1786 } from '../c17/c1786';
import { Component1787 } from '../c17/c1787';
import { Component1788 } from '../c17/c1788';

interface Item595<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode595 { Compact, Expanded, Hidden }

export interface Component595Props extends BaseProps {
  label?: string;
  initialMode?: Mode595;
  children?: ReactNode;
}

function computeItems595(seed: number, size: number): Item595[] {
  const items: Item595[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 909) % 997 });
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

export function Component595({ id, depth, className, onSelect, label = 'Component 595', initialMode = Mode595.Compact }: Component595Props) {
  const [mode, setMode] = useState<Mode595>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems595(909, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode595.Compact ? Mode595.Expanded : Mode595.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode595.Hidden) return null;

  return (
    <section className={classNames('component-595', className, mode === Mode595.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode595.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1786 id={id + '-1786'} depth={depth + 1} onSelect={onSelect} />
        <Component1787 id={id + '-1787'} depth={depth + 1} onSelect={onSelect} />
        <Component1788 id={id + '-1788'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
