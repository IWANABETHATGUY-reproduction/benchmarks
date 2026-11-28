import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2950 } from '../c29/c2950';
import { Component2951 } from '../c29/c2951';
import { Component2952 } from '../c29/c2952';

interface Item983<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode983 { Compact, Expanded, Hidden }

export interface Component983Props extends BaseProps {
  label?: string;
  initialMode?: Mode983;
  children?: ReactNode;
}

function computeItems983(seed: number, size: number): Item983[] {
  const items: Item983[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 922) % 997 });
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

export function Component983({ id, depth, className, onSelect, label = 'Component 983', initialMode = Mode983.Compact }: Component983Props) {
  const [mode, setMode] = useState<Mode983>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems983(922, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode983.Compact ? Mode983.Expanded : Mode983.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode983.Hidden) return null;

  return (
    <section className={classNames('component-983', className, mode === Mode983.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode983.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2950 id={id + '-2950'} depth={depth + 1} onSelect={onSelect} />
        <Component2951 id={id + '-2951'} depth={depth + 1} onSelect={onSelect} />
        <Component2952 id={id + '-2952'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
