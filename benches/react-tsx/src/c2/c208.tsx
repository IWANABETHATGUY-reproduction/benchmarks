import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component625 } from '../c6/c625';
import { Component626 } from '../c6/c626';
import { Component627 } from '../c6/c627';

interface Item208<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode208 { Compact, Expanded, Hidden }

export interface Component208Props extends BaseProps {
  label?: string;
  initialMode?: Mode208;
  children?: ReactNode;
}

function computeItems208(seed: number, size: number): Item208[] {
  const items: Item208[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 284) % 997 });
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

export function Component208({ id, depth, className, onSelect, label = 'Component 208', initialMode = Mode208.Compact }: Component208Props) {
  const [mode, setMode] = useState<Mode208>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems208(284, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode208.Compact ? Mode208.Expanded : Mode208.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode208.Hidden) return null;

  return (
    <section className={classNames('component-208', className, mode === Mode208.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode208.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component625 id={id + '-625'} depth={depth + 1} onSelect={onSelect} />
        <Component626 id={id + '-626'} depth={depth + 1} onSelect={onSelect} />
        <Component627 id={id + '-627'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
