import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component562 } from '../c5/c562';
import { Component563 } from '../c5/c563';
import { Component564 } from '../c5/c564';

interface Item187<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode187 { Compact, Expanded, Hidden }

export interface Component187Props extends BaseProps {
  label?: string;
  initialMode?: Mode187;
  children?: ReactNode;
}

function computeItems187(seed: number, size: number): Item187[] {
  const items: Item187[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 72) % 997 });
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

export function Component187({ id, depth, className, onSelect, label = 'Component 187', initialMode = Mode187.Compact }: Component187Props) {
  const [mode, setMode] = useState<Mode187>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems187(72, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode187.Compact ? Mode187.Expanded : Mode187.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode187.Hidden) return null;

  return (
    <section className={classNames('component-187', className, mode === Mode187.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode187.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component562 id={id + '-562'} depth={depth + 1} onSelect={onSelect} />
        <Component563 id={id + '-563'} depth={depth + 1} onSelect={onSelect} />
        <Component564 id={id + '-564'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
