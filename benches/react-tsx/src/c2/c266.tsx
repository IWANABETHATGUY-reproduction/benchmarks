import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component799 } from '../c7/c799';
import { Component800 } from '../c8/c800';
import { Component801 } from '../c8/c801';

interface Item266<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode266 { Compact, Expanded, Hidden }

export interface Component266Props extends BaseProps {
  label?: string;
  initialMode?: Mode266;
  children?: ReactNode;
}

function computeItems266(seed: number, size: number): Item266[] {
  const items: Item266[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 436) % 997 });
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

export function Component266({ id, depth, className, onSelect, label = 'Component 266', initialMode = Mode266.Compact }: Component266Props) {
  const [mode, setMode] = useState<Mode266>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems266(436, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode266.Compact ? Mode266.Expanded : Mode266.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode266.Hidden) return null;

  return (
    <section className={classNames('component-266', className, mode === Mode266.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode266.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component799 id={id + '-799'} depth={depth + 1} onSelect={onSelect} />
        <Component800 id={id + '-800'} depth={depth + 1} onSelect={onSelect} />
        <Component801 id={id + '-801'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
