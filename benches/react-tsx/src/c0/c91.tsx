import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component274 } from '../c2/c274';
import { Component275 } from '../c2/c275';
import { Component276 } from '../c2/c276';

interface Item91<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode91 { Compact, Expanded, Hidden }

export interface Component91Props extends BaseProps {
  label?: string;
  initialMode?: Mode91;
  children?: ReactNode;
}

function computeItems91(seed: number, size: number): Item91[] {
  const items: Item91[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 143) % 997 });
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

export function Component91({ id, depth, className, onSelect, label = 'Component 91', initialMode = Mode91.Compact }: Component91Props) {
  const [mode, setMode] = useState<Mode91>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems91(143, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode91.Compact ? Mode91.Expanded : Mode91.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode91.Hidden) return null;

  return (
    <section className={classNames('component-91', className, mode === Mode91.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode91.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component274 id={id + '-274'} depth={depth + 1} onSelect={onSelect} />
        <Component275 id={id + '-275'} depth={depth + 1} onSelect={onSelect} />
        <Component276 id={id + '-276'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
