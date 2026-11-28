import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2323 } from '../c23/c2323';
import { Component2324 } from '../c23/c2324';
import { Component2325 } from '../c23/c2325';

interface Item774<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode774 { Compact, Expanded, Hidden }

export interface Component774Props extends BaseProps {
  label?: string;
  initialMode?: Mode774;
  children?: ReactNode;
}

function computeItems774(seed: number, size: number): Item774[] {
  const items: Item774[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 291) % 997 });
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

export function Component774({ id, depth, className, onSelect, label = 'Component 774', initialMode = Mode774.Compact }: Component774Props) {
  const [mode, setMode] = useState<Mode774>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems774(291, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode774.Compact ? Mode774.Expanded : Mode774.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode774.Hidden) return null;

  return (
    <section className={classNames('component-774', className, mode === Mode774.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode774.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2323 id={id + '-2323'} depth={depth + 1} onSelect={onSelect} />
        <Component2324 id={id + '-2324'} depth={depth + 1} onSelect={onSelect} />
        <Component2325 id={id + '-2325'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
