import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4054 } from '../c40/c4054';
import { Component4055 } from '../c40/c4055';
import { Component4056 } from '../c40/c4056';

interface Item1351<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1351 { Compact, Expanded, Hidden }

export interface Component1351Props extends BaseProps {
  label?: string;
  initialMode?: Mode1351;
  children?: ReactNode;
}

function computeItems1351(seed: number, size: number): Item1351[] {
  const items: Item1351[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 364) % 997 });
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

export function Component1351({ id, depth, className, onSelect, label = 'Component 1351', initialMode = Mode1351.Compact }: Component1351Props) {
  const [mode, setMode] = useState<Mode1351>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1351(364, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1351.Compact ? Mode1351.Expanded : Mode1351.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1351.Hidden) return null;

  return (
    <section className={classNames('component-1351', className, mode === Mode1351.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1351.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4054 id={id + '-4054'} depth={depth + 1} onSelect={onSelect} />
        <Component4055 id={id + '-4055'} depth={depth + 1} onSelect={onSelect} />
        <Component4056 id={id + '-4056'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
