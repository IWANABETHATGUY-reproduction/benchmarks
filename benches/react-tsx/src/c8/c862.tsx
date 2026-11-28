import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2587 } from '../c25/c2587';
import { Component2588 } from '../c25/c2588';
import { Component2589 } from '../c25/c2589';

interface Item862<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode862 { Compact, Expanded, Hidden }

export interface Component862Props extends BaseProps {
  label?: string;
  initialMode?: Mode862;
  children?: ReactNode;
}

function computeItems862(seed: number, size: number): Item862[] {
  const items: Item862[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 879) % 997 });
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

export function Component862({ id, depth, className, onSelect, label = 'Component 862', initialMode = Mode862.Compact }: Component862Props) {
  const [mode, setMode] = useState<Mode862>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems862(879, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode862.Compact ? Mode862.Expanded : Mode862.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode862.Hidden) return null;

  return (
    <section className={classNames('component-862', className, mode === Mode862.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode862.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2587 id={id + '-2587'} depth={depth + 1} onSelect={onSelect} />
        <Component2588 id={id + '-2588'} depth={depth + 1} onSelect={onSelect} />
        <Component2589 id={id + '-2589'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
